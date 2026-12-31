# Portfolio Media & Assets

Place authentic photographs and certificates in this directory, then reference them in `src/data/portfolio.ts`.
Unavailable images are automatically hidden rather than replaced with fabricated visuals.

Suggested paths:
- `portrait.jpg` → Hero portrait (`personal.portraitUrl`)
- `about.jpg` → About section photo (`personal.aboutPhotoUrl`)
- `award-academic.jpg` → Academic Excellence Award photo/certificate (`achievements.academicAward.imageUrl`)
- `msme-hackathon.jpg` → MSME 5.0 Hackathon winning moment (`achievements.hackathon.imageUrl`)
- `gallery-*.jpg` → Event/hackathon/certificate gallery items (`achievementGallery`)
- `edam-*.jpg` → e-DAM workshop/mentoring photos (`leadership.photos`)
- `cert-*.jpg` → Original certification images (`certifications[].imageUrl`)

Also place your resume PDF at:
- `public/resume/Sowmya_Kumari_Resume.pdf`
