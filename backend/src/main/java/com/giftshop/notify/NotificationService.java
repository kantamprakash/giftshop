package com.giftshop.notify;

import com.giftshop.quote.QuoteDto;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

/** Emails the owner about new quote requests and sends the customer an acknowledgement. */
@Service
public class NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);

    private final ObjectProvider<JavaMailSender> mailSender;
    private final String mailHost;
    private final String notifyTo;
    private final String from;
    private final String brand;

    public NotificationService(ObjectProvider<JavaMailSender> mailSender,
                               @Value("${spring.mail.host:}") String mailHost,
                               @Value("${app.notify.to:}") String notifyTo,
                               @Value("${app.notify.from:}") String from,
                               @Value("${app.brand.name}") String brand) {
        this.mailSender = mailSender;
        this.mailHost = mailHost;
        this.notifyTo = notifyTo;
        this.from = from;
        this.brand = brand;
    }

    @Async
    public void quoteReceived(QuoteDto q) {
        log.info("New quote {} from {} ({} items, {} units)", q.reference(), q.companyName(), q.items().size(),
                q.totalQuantity());
        JavaMailSender sender = mailSender.getIfAvailable();
        if (sender == null || mailHost.isBlank() || from.isBlank()) {
            log.info("Mail not configured; skipping emails for {}", q.reference());
            return;
        }
        if (!notifyTo.isBlank()) send(sender, notifyTo, q.email(),
                "New quote request " + q.reference() + " – " + q.companyName(), ownerBody(q));
        send(sender, q.email(), notifyTo.isBlank() ? null : notifyTo,
                brand + ": we received your quote request " + q.reference(), customerBody(q));
    }

    private void send(JavaMailSender sender, String to, String replyTo, String subject, String body) {
        try {
            var msg = new SimpleMailMessage();
            msg.setFrom(from);
            msg.setTo(to);
            if (replyTo != null) msg.setReplyTo(replyTo);
            msg.setSubject(subject);
            msg.setText(body);
            sender.send(msg);
        } catch (Exception e) {
            log.warn("Failed to send email '{}': {}", subject, e.getMessage());
        }
    }

    private String items(QuoteDto q) {
        if (q.items().isEmpty()) return "  (no catalogue items – see message)";
        return q.items().stream().map(i -> "  - " + i.name() + " x " + i.quantity()).collect(Collectors.joining("\n"));
    }

    private String ownerBody(QuoteDto q) {
        return """
                New quote request %s

                Company:   %s
                Contact:   %s%s
                Email:     %s
                Phone:     %s
                Budget:    %s per unit
                Needed by: %s
                Deliver to: %s

                Items:
                %s

                Personalisation: %s
                Brand colours:   %s
                Logo uploaded:   %s
                Names list:      %s

                Message:
                %s

                Open the admin panel to update the status.
                """.formatted(q.reference(), q.companyName(), q.contactName(),
                q.designation() == null ? "" : " (" + q.designation() + ")", q.email(), q.phone(),
                dash(q.budgetPerUnit()), q.deliveryDate() == null ? "-" : q.deliveryDate().toString(),
                dash(q.deliveryLocation()), items(q), dash(q.personalization()), dash(q.brandColours()),
                q.logoOriginalName() == null ? "no" : q.logoOriginalName(),
                q.namesOriginalName() == null ? "no" : q.namesOriginalName(), dash(q.message()));
    }

    private String customerBody(QuoteDto q) {
        return """
                Hi %s,

                Thank you for your enquiry. Your quote reference is %s.

                What you asked about:
                %s

                We will get back to you within one working day with a quotation and design mock-up.
                Reply to this email if you want to add anything.

                Regards,
                %s
                """.formatted(q.contactName(), q.reference(), items(q), brand);
    }

    private static String dash(String v) {
        return v == null || v.isBlank() ? "-" : v;
    }
}
