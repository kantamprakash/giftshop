-- Sample illustrations (served by the website from /samples/). Only fills items without a photo,
-- so real photos uploaded in the admin panel are never overwritten. Replace them via /admin.
update product  set image_url = '/samples/' || slug || '.svg' where image_url is null and slug in (
  'insulated-steel-bottle', 'temperature-display-bottle', 'ceramic-coffee-mug', 'hardbound-diary', 'metal-pen',
  'id-card-holder-lanyard', 'wooden-desk-organizer', 'acrylic-nameplate', 'logo-mousepad', 'jute-tote-bag',
  'laptop-backpack', 'logo-tshirt', 'metal-keychain', 'wireless-charger-pad');
update gift_kit set image_url = '/samples/' || slug || '.svg' where image_url is null and slug in (
  'starter-welcome-kit', 'premium-welcome-kit', 'executive-gift-box', 'diwali-corporate-hamper');
