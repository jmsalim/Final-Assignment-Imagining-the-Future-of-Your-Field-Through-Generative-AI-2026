# Reflection

## What I built

I built the front end for DIRT (Disaster Image Recognition and Triage), a tool
that takes a single photo from a disaster scene and tries to make sense of it
fast. The user uploads a picture, optionally types where they think it was
taken, and the page comes back with a triage label (what kind of disaster,
how severe, how informative the photo is), shows which specialist models
fired on the image, overlays the masks or boxes on top of the picture, and
also cross-checks the image's EXIF GPS against the user's location claim
through OpenStreetMap.

The AI side is mostly the existing trained models I'd already built for the
class. The new piece for this assignment is everything that wraps them: the
upload flow, the multi-specialist routing logic, the EXIF + geocoding check,
and the explanation panel that tells the user in plain words what each model
did and how confident it is. So the icon grid only lights up what's relevant, the language is
written in everyday english, and every accuracy figure is shown as
"77% accurate at recognising X" instead of "F1 = 0.77".

## What was hard

The biggest challenge was figuring out what to show and what to hide. The
scene classifier produces four outputs at once (type, severity,
informativeness, humanitarian impact). I left all four on the page at first
becuase the model gives them to you for free. After looking at it for a
while I realised the "humanitarian" one was actually misleading. It says
things like "casualties 42%" which sounds way more confident than it is, and
the underlying head has the worst F1 of the four. So I pulled it out of the
UI even though the model still computes it. Knowing what NOT to show ended
up mattering more than I expected.

The other tricky thing was compound disasters. The first version of the
pipeline routed each image to one specialist based on the top class. But
real disaster photos often have a landslide AND a damaged road AND smoke in
the same frame. So I rewrote the routing to run multiple specialists in
parallel when the scene classifier's confidence is high enough on more than
one class, plus the cheap YOLO detectors run on every image regardless. The
UI had to be redesigned to handle that, since you can't really say "routed
to fire detection" anymore when three things fired at once. That's why the
result page now has a row of colored chips at the top, one per fired
specialist, and the read-out panel shows a section for each.

The location claim input gave me the most UI trouble for how simple it
sounds. First version was just a borderless text field and people couldn't
tell it was clickable. Made it look like an input with a label, a pin icon,
a focus state, a clear button, a darker placeholder that disappears when
you focus. Small thing but it took alot of iteration to feel right.

The other thing I kept running into is models being confidently wrong on
images they shouldn't have an opinion on. Stylized stock photos, AI-generated
disaster scenes, illustrations: the YOLO road-damage detector finds zero
objects on them at default confidence even when there are obvious cracks.
I lowered the threshold for the always-on detectors, but it's still a
reminder that these models work best on the kind of images they were trained
on (real dashcam shots, in this case) and start drifting on anything else.

## What I would improve

If I had more time I'd build the situation map I scoped out but cut. The
idea was a criteria tab where the user defines what counts as "important",
plus a map that pins all uploaded images that meet those criteria. I started
sketching it but realised it needed persistence (localStorage at minimum,
ideally a real backend) and a map library, so I deferred it.

I'd also like to add a "capture on device" path. Right now the user uploads
files, which means the EXIF GPS is whatever the camera saved. If the user
takes the photo through the page itself with `getCurrentPosition()`, we get
fresh GPS coordinates and a fresh timestamp that nobody can fake. That's the
real version of the metadata-vs-claim feature.

Three more things on the list:
1. Calibrate the softmax outputs on a held-out set so the percentages mean
   something close to actual probability, not just "what the model spit
   out". Right now "63%" doesn't really mean the model is right 63% of
   the time on similar inputs.
2. Mobile layout. This is the main next phase in reality, as the application is meant to be mobile driven. The current page assumes a wide screen and the icon grid
   wraps badly under 800px. Real disaster responders are on phones and on the scene.
3. A way to share a result. Right now if a user gets an interesting
   read-out they can't link to it; it dies on refresh. A simple "save to
   URL" with a session ID would fix this.

The honest summary is that I focused on making one workflow feel right (drop
a photo, get a clear result, understand why) rather than trying to ship every
feature I'd imagined. I think the depth-over-breadth tradeoff was the right
call, at least for this version of the front end. The map and the criteria builder can come later.
