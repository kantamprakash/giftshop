-- Starter catalogue. Prices are PLACEHOLDER "starting from" prices in rupees:
-- replace them with real figures once supplier quotations are in (admin panel or SQL).

insert into gift_kit (slug, name, kit_type, short_description, description, contents, starting_price, min_order_qty, lead_time_days, sort_order) values
('starter-welcome-kit', 'Starter Welcome Kit', 'WELCOME_KIT',
 'A warm first-day welcome for every new joiner.',
 'Everything a new employee needs on day one, branded with your company logo and packed in a printed sleeve with a personalised welcome card.',
 'Customised A5 notebook|Branded pen|Logo coffee mug|Personalised welcome card', 499, 25, 7, 1),
('premium-welcome-kit', 'Premium Welcome Kit', 'WELCOME_KIT',
 'Our most popular onboarding kit for growing teams.',
 'A premium onboarding box with an insulated bottle, hardbound diary and pen, each carrying your logo, plus the employee''s name on the box.',
 'Insulated steel bottle (logo printed)|Premium hardbound diary|Metal pen|Custom-printed gift box with employee name|Welcome card', 999, 25, 10, 2),
('executive-gift-box', 'Executive Gift Box', 'EXECUTIVE',
 'For leadership hires, clients and key partners.',
 'A rigid magnetic gift box with laser-engraved premium accessories. Ideal for client appreciation, leadership onboarding and milestones.',
 'Premium temperature-display bottle|Executive leather-finish diary|Engraved metal pen|Rigid magnetic gift box|Personalised message card', 1999, 10, 12, 3),
('diwali-corporate-hamper', 'Diwali Corporate Hamper', 'HAMPER',
 'Festive hampers for employees and clients.',
 'Curated festive hamper with branded packaging. Contents can be adjusted to your budget.',
 'Dry fruits / sweets box|Decorative diya set|Branded mug or bottle|Festive greeting card with your logo', 799, 25, 14, 4);

insert into product (slug, name, category, short_description, description, starting_price, min_order_qty, lead_time_days, customization_options, featured, sort_order) values
('insulated-steel-bottle', 'Insulated Steel Bottle (750 ml)', 'DRINKWARE', 'Keeps drinks hot or cold for hours.', 'Double-wall stainless steel bottle. Logo by UV print or laser engraving; names engraved individually.', 299, 25, 7, 'Logo|Employee name|Brand colour', true, 1),
('temperature-display-bottle', 'Smart Temperature Bottle', 'DRINKWARE', 'LED temperature display on the lid.', 'Premium steel bottle with a touch LED lid that shows the drink temperature.', 449, 25, 10, 'Logo|Employee name', true, 2),
('ceramic-coffee-mug', 'Ceramic Coffee Mug', 'DRINKWARE', 'Classic 330 ml mug with full-colour print.', 'Sublimation-printed ceramic mug. Logo, names or a custom design.', 149, 25, 5, 'Logo|Employee name|Full-colour design', false, 3),
('hardbound-diary', 'Premium Hardbound Diary (A5)', 'STATIONERY', 'Ruled diary with logo debossing or print.', 'A5 hardbound diary with ribbon marker and elastic band.', 199, 25, 7, 'Logo|Employee name|Brand colour', true, 4),
('metal-pen', 'Metal Ball Pen', 'STATIONERY', 'Smooth-writing pen, laser engraved.', 'Metal-body ball pen with laser-engraved logo or name.', 99, 50, 5, 'Logo|Employee name', false, 5),
('id-card-holder-lanyard', 'ID Card Holder + Lanyard', 'STATIONERY', 'Branded lanyard with card holder.', 'Polyester lanyard printed in your brand colours with a clear card holder.', 79, 50, 7, 'Logo|Brand colour', false, 6),
('wooden-desk-organizer', 'Wooden Desk Organizer', 'DESK', 'Pen stand and mobile holder in one.', 'MDF/wood desk organizer with pen slots and a mobile stand, laser engraved.', 399, 25, 10, 'Logo|Employee name', true, 7),
('acrylic-nameplate', 'Acrylic Desk Nameplate', 'DESK', 'Personalised nameplate for every desk.', 'UV-printed acrylic nameplate with employee name, designation and logo.', 249, 10, 7, 'Logo|Employee name|Designation', false, 8),
('logo-mousepad', 'Logo Mousepad', 'DESK', 'Full-colour printed mousepad.', 'Anti-slip mousepad with full-colour sublimation print.', 129, 25, 5, 'Logo|Full-colour design', false, 9),
('jute-tote-bag', 'Jute Tote Bag', 'BAGS', 'Eco-friendly bag, screen printed.', 'Sturdy jute tote with screen-printed logo. Great for events and conferences.', 149, 50, 7, 'Logo|Brand colour', false, 10),
('laptop-backpack', 'Laptop Backpack', 'BAGS', 'Padded backpack for 15.6" laptops.', 'Water-resistant laptop backpack with embroidered or printed logo.', 899, 25, 12, 'Logo', true, 11),
('logo-tshirt', 'Cotton Logo T-shirt', 'APPAREL', 'Round-neck cotton tee with logo print.', 'Bio-washed cotton T-shirt, screen or DTF printed. All sizes.', 249, 50, 10, 'Logo|Brand colour|Name on back', false, 12),
('metal-keychain', 'Metal Keychain', 'TECH', 'Engraved keychain for giveaways.', 'Metal keychain with laser-engraved logo or name.', 59, 100, 5, 'Logo|Employee name', false, 13),
('wireless-charger-pad', 'Wireless Charging Pad', 'TECH', 'Fast wireless charger with logo.', 'Slim wireless charging pad with UV-printed or engraved logo.', 599, 25, 10, 'Logo', false, 14);
