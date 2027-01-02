# Dhumketu post picture kit
Draws one 1080x1350 picture for a post on the Facebook page Dhumketu Tour & Travels.

`bash make.sh job.json out.jpg` (needs Chrome or Chromium; finds Playwright's copy in /opt/pw-browsers). Then LOOK at the picture before using it.

job.json: {"pill":"short topic","line1":"small white line","line2":"big gold line, at most about 20 characters","scene":"NAME"}
Examples are in jobs/. The bottom border (logo, phone 01873416505, services) is the same in every picture: do not change it.

Scenes: bags (backpack yes, suitcase no; left/right = labels), rooms (double and twin room; left/right = labels), checklist (items = 3 or 4 short lines; fits any advice post), flight, bus, hotel, visa, beach (Saint Martin, Cox's Bazar, Kuakata), teagarden (Sylhet).
Photo instead of a scene: "photo":"dhumketu-tents-at-night.jpg" or dhumketu-campfire-and-tents.jpg or dhumketu-camping-field.jpg, with "caption":"ছবি: চর কুকরি-মুকরি, ভোলা" and "focus":"50% 70%". These are the owner's own photos; use them for camping posts only and never as another place.
For a new subject, add a scene function to scenes.js with the same helpers and colours. No real brands, airlines or hotels, and no photos from the internet.
evergreen/: finished promotion pictures, usable as they are.
