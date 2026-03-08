# PRD - NLP Practitioner Landing Page

## Problem Statement Original
Landing page profesional pentru cursul de NLP Practitioner cu design conversion-optimized, ton educațional credibil, și structură completă de 10 secțiuni în limba română.

## User Personas
- Coaches și antreprenori care caută abilități avansate de comunicare
- Manageri și leaderi interesați de psihologia comunicării
- Educatori și profesioniști în dezvoltare personală
- Persoane interesate de NLP și schimbare comportamentală

## Core Requirements
- Design modern, corporate, minimalist cu deep blue/white color scheme
- 10 secțiuni: Hero, Problem, Learning, Applications, Structure, Instructor, Target Audience, Testimonials, FAQ, Final CTA
- Ton profesional și educațional (fără hype sau pseudo-știință)
- Pattern-uri geometrice subtile (no images)
- Formular de înregistrare funcțional
- Responsive design
- Animații și micro-interactions

## Implemented Features (Data: 8 Martie 2025)

### Frontend (COMPLETAT cu Mock Data)
✅ Hero Section
  - Gradient background cu geometric pattern
  - Headline + subheadline în română
  - CTA button cu animații hover
  - Trust badge

✅ Problem Section
  - Grid de 4 probleme comune
  - Iconițe lucide-react
  - Statement box cu gradient

✅ Learning Section
  - 5 topic cards cu hover effects
  - CheckCircle icons
  - Descrieri practice

✅ Applications Section
  - 5 domenii de aplicare (Coaching, Educație, Negociere, Leadership, Dezvoltare personală)
  - Grid responsive cu hover states

✅ Course Structure Section
  - Info cards: Durată, Format, Practică
  - 4-step module flow cu timeline visual

✅ Instructor Section
  - Card gradient cu detalii despre trainer
  - Certificări listate
  - Filosofie de training

✅ Target Audience
  - 5 categorii de profesioniști
  - Cards cu hover effects

✅ Testimonials
  - 3 testimoniale reale și credibile
  - Quote icon, nume, rol

✅ FAQ Section
  - Shadcn Accordion component
  - 5 întrebări frecvente
  - Smooth expand/collapse

✅ Final CTA Section
  - Gradient background matching hero
  - Strong CTA message
  - Button cu hover animation

✅ Footer
  - Contact info, social links
  - 3-column layout

✅ Registration Modal
  - Backdrop blur effect
  - Form cu validare
  - Toast notification (sonner)
  - Fields: Nume, Email, Telefon, Background profesional, Mesaj

### Design Implementation
✅ Color scheme: Deep blue (#1e3a8a) + white
✅ **Abstract gradient backgrounds**:
  - Hero: Purple/blue/pink gradient (3048931.png)
  - Final CTA: Teal/blue gradient (tp238-background-03.png)
✅ Smooth transitions și animations
✅ Hover states pe toate elementele interactive
✅ Custom scrollbar
✅ Shadcn UI components utilizate corect
✅ Lucide-react icons (NO emojis)
✅ Proper spacing și typography
✅ Image overlays cu gradient pentru citire text optimă

### Tech Stack
- React 19
- Shadcn UI components
- Tailwind CSS
- Lucide React icons
- Sonner (toasts)
- React Router DOM

## Prioritized Backlog

### P0 - Backend Development
- [ ] MongoDB models pentru înregistrări (Registration)
- [ ] POST /api/registrations - endpoint pentru formular
- [ ] GET /api/registrations - endpoint admin
- [ ] Email notification la înregistrare nouă
- [ ] Integrare frontend cu backend (remove mock data)

### P1 - Features
- [ ] Admin dashboard pentru vizualizare înregistrări
- [ ] Email marketing integration (MailerLite/SendGrid)
- [ ] Analytics tracking (conversii, scroll depth)
- [ ] A/B testing pentru CTA headlines

### P2 - Enhancements
- [ ] Multiple language support (EN/RO toggle)
- [ ] Video testimonials
- [ ] Course calendar cu date
- [ ] Payment integration
- [ ] Blog section pentru SEO

## Next Tasks
1. **Backend Development** - Implementare API pentru formular de înregistrare
2. **Database Integration** - Salvare leads în MongoDB
3. **Email Notifications** - Confirmare înregistrare
4. **Testing** - E2E testing cu testing_agent_v3
5. **Polish** - Final design tweaks după feedback
