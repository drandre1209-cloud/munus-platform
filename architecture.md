# MUNUS Marketing Website — Architecture & Design

## Scope
This project now contains the mascot-free MUNUS marketing and waitlist experience described in the uploaded brief. The earlier loading-only screen has been replaced by a reviewable landing page in the current bound Manus project.

## Design direction
The visual language is **Editorial Network**: a saturated Celtic Blue field, warm Ivory paper, heavy expressive type, and original line-art compositions inspired by the supplied reference's sense of human connection. The reference informs color, rhythm, and illustration energy; no third-party artwork is copied and no mascot is used.

### Principles
The proposition should be understood in seconds. Calls to action are unmistakable but not coercive. The service is explained as a transparent agreement between people, not an autonomous pricing or booking engine. Motion adds orientation and delight but never competes with content.

### Page structure
The single-page experience contains a hero, blue process ribbon, interactive How It Works journey, separate customer and provider sections, category cards, waitlist band, FAQ, and footer. Navigation anchors to the major sections and collapses into a mobile menu.

### Interaction model
Journey tabs update the active demonstration step. Audience sections give customers and providers distinct benefits and calls to action. FAQ rows expand with accessible button state. The waitlist form validates an email and clearly reports that the current submission is a preview until the backend is approved; it does not fabricate persistence.

### Technical structure
`client/src/pages/Home.tsx` owns the page composition and small interaction state. `client/src/index.css` owns the responsive design system and original CSS line-art illustrations. `client/public/assets/munus-mark.png` remains the official MUNUS mark. `client/public/manus-routes.json` declares the homepage route. The project retains server capability from the existing scaffold but does not add a database or production integration.
