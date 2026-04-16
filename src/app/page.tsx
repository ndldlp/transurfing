'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      
      {/* ─── Navigation ─── */}
      <nav className="fixed w-full top-0 z-50 bg-[#07060e]/70 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-violet-500/30">
              T
            </div>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-space)] text-xl font-bold tracking-tight text-white">
                Transurfing
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-violet-400 font-semibold">
                Centre Francophone
              </span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
            <Link href="#approche" className="hover:text-violet-400 transition-colors">L&apos;Approche</Link>
            <Link href="#formations" className="hover:text-violet-400 transition-colors">Formations</Link>
            <Link href="#agenda" className="hover:text-violet-400 transition-colors">Agenda</Link>
            <Link href="#contact" className="hover:text-violet-400 transition-colors">Contact</Link>
            <Link href="#cpf" className="px-5 py-2.5 bg-gradient-to-r from-violet-600 to-cyan-500 text-white rounded-full hover:opacity-90 transition shadow-lg shadow-violet-600/30 font-semibold text-sm">
              Financement CPF
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="hero-mesh noise relative pt-40 pb-24 px-6 md:pt-52 md:pb-36 flex-1 flex flex-col justify-center overflow-hidden">
        <div className="absolute top-20 left-[10%] w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px] orb"></div>
        <div className="absolute bottom-10 right-[10%] w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[100px] orb orb-delay"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-amber-500/10 rounded-full blur-[80px]"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.05] text-violet-300 text-sm font-medium mb-10 border border-violet-500/20 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse"></span>
            Modèle quantique de réalisation individuelle
          </div>
          <h1 className="font-[family-name:var(--font-space)] text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.05] tracking-tight">
            Ne subissez plus<br />la réalité.{' '}
            <span className="text-gradient-vibrant">Choisissez-la.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 mb-14 max-w-2xl mx-auto leading-relaxed">
            Découvrez le Transurfing de Vadim Zeland. Apprenez à surfer sur les lignes de vie et manifestez la réalité qui vous correspond, en toute légèreté.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#formations" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-violet-600 to-cyan-500 text-white rounded-full font-semibold hover:opacity-90 transition shadow-xl shadow-violet-600/30 hover:-translate-y-0.5">
              Découvrir nos formations
            </a>
            <a href="#agenda" className="w-full sm:w-auto px-8 py-4 bg-white/[0.06] text-white border border-white/10 rounded-full font-medium hover:bg-white/[0.1] transition backdrop-blur-sm">
              <i className="far fa-calendar-alt mr-2 text-cyan-400"></i>
              Voir l&apos;agenda 2026
            </a>
          </div>
        </div>
      </section>

      {/* ─── Réassurance ─── */}
      <section className="relative z-10 -mt-12 px-6 pb-16">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: 'fa-certificate', color: 'violet', title: 'Approuvé par Vadim Zeland', desc: 'Le seul centre francophone officiel reconnu par l\'auteur.' },
            { icon: 'fa-graduation-cap', color: 'cyan', title: 'Financement CPF', desc: 'Formations éligibles au Compte Personnel de Formation.' },
            { icon: 'fa-globe', color: 'amber', title: 'Présence Internationale', desc: 'France, Belgique, Suisse et Île de La Réunion.' },
          ].map((item, i) => (
            <div key={i} className={`card-glow bg-white/[0.03] backdrop-blur-xl rounded-2xl p-6 flex items-start gap-4`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                item.color === 'violet' ? 'bg-violet-500/15 text-violet-400' :
                item.color === 'cyan' ? 'bg-cyan-500/15 text-cyan-400' :
                'bg-amber-500/15 text-amber-400'
              }`}>
                <i className={`fas ${item.icon} text-lg`}></i>
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── L'Approche ─── */}
      <section id="approche" className="py-28 px-6 relative noise">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/20 to-transparent pointer-events-none"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-violet-400 mb-4 block">Philosophie</span>
            <h2 className="font-[family-name:var(--font-space)] text-4xl md:text-6xl font-bold text-white mb-6">L&apos;Approche Transurfing</h2>
            <p className="text-lg text-white/40 max-w-2xl mx-auto leading-relaxed">
              Un modèle de gestion de la réalité fondé sur la physique quantique, développé par Vadim Zeland.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: 'fa-water', color: 'from-violet-600 to-purple-600', glow: 'shadow-violet-600/20', title: 'Les Lignes de Vie', desc: 'La réalité est un espace de variantes infinies. Chaque choix vous positionne sur une ligne de vie différente. Le Transurfing vous apprend à naviguer consciemment.' },
              { icon: 'fa-yin-yang', color: 'from-cyan-500 to-teal-500', glow: 'shadow-cyan-500/20', title: 'Importance & Pendules', desc: 'Les « pendules » sont des structures énergétiques qui captent votre énergie. En réduisant l\'importance, vous reprenez votre pouvoir créateur.' },
              { icon: 'fa-infinity', color: 'from-amber-500 to-orange-500', glow: 'shadow-amber-500/20', title: 'Intention & Frailing', desc: 'L\'intention extérieure — agir sans forcer, en laissant la réalité venir à soi. Le frailing transforme chaque interaction en échange gagnant-gagnant.' },
            ].map((item, i) => (
              <div key={i} className="card-glow bg-white/[0.03] rounded-2xl p-8 backdrop-blur-sm">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 shadow-lg ${item.glow}`}>
                  <i className={`fas ${item.icon} text-white text-xl`}></i>
                </div>
                <h3 className="font-[family-name:var(--font-space)] font-semibold text-xl text-white mb-3">{item.title}</h3>
                <p className="text-white/40 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-cyan-600/20 backdrop-blur-sm"></div>
            <div className="relative p-10 md:p-14 text-center border border-white/[0.08] rounded-2xl">
              <blockquote className="font-[family-name:var(--font-space)] text-2xl md:text-3xl text-white/90 italic mb-4 max-w-3xl mx-auto leading-relaxed font-light">
                &laquo; La réalité vous est donnée non pas comme une prison, mais comme un miroir. Elle reflète votre attitude à son égard. &raquo;
              </blockquote>
              <p className="text-violet-400 font-semibold tracking-wide">— Vadim Zeland</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Formations ─── */}
      <section id="formations" className="py-28 px-6 relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[150px]"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-4 block">Catalogue</span>
            <h2 className="font-[family-name:var(--font-space)] text-4xl md:text-6xl font-bold text-white mb-6">Nos Formations</h2>
            <p className="text-lg text-white/40 max-w-2xl mx-auto">
              Du débutant au praticien certifié — en présentiel ou en ligne.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { level: 'Niveau 1', title: 'Éveil — Les Fondamentaux', duration: '3 jours', price: '590 €', cpf: true, accent: 'violet', points: ['L\'espace des variantes', 'Réduire l\'importance', 'Les pendules énergétiques', 'Premières pratiques guidées'] },
              { level: 'Niveau 2', title: 'Navigation — Pratique Avancée', duration: '4 jours', price: '890 €', cpf: true, accent: 'cyan', points: ['L\'intention extérieure', 'Le frailing relationnel', 'Coordination intention / réalité', 'Exercices d\'ancrage quotidien'] },
              { level: 'Niveau 3', title: 'Maîtrise — Certification', duration: '5 jours', price: '1 490 €', cpf: true, accent: 'amber', points: ['Techniques avancées de Zeland', 'Accompagnement individuel', 'Projet de certification', 'Supervision & communauté'] },
              { level: 'En ligne', title: 'Initiation — 100% Digital', duration: '6 semaines', price: '290 €', cpf: false, accent: 'violet', points: ['12 modules vidéo HD', 'Exercices pratiques', 'Forum privé', 'Accès à vie'] },
              { level: 'Atelier', title: 'Masterclass Thématique', duration: '1 journée', price: '150 €', cpf: false, accent: 'cyan', points: ['Thème rotatif trimestriel', 'Pratique intensive', 'Groupe restreint (12 max)', 'Support post-atelier'] },
              { level: 'Retraite', title: 'Retraite Immersive Réunion', duration: '7 jours', price: '2 200 €', cpf: false, accent: 'amber', points: ['Hébergement inclus', 'Nature & méditation', 'Pratique en immersion totale', 'Suivi post-retraite 3 mois'] },
            ].map((f, i) => {
              const accentMap = { violet: { badge: 'bg-violet-500/15 text-violet-400', check: 'text-violet-400', btn: 'from-violet-600 to-purple-600', shadow: 'shadow-violet-600/20' }, cyan: { badge: 'bg-cyan-500/15 text-cyan-400', check: 'text-cyan-400', btn: 'from-cyan-500 to-teal-500', shadow: 'shadow-cyan-500/20' }, amber: { badge: 'bg-amber-500/15 text-amber-400', check: 'text-amber-400', btn: 'from-amber-500 to-orange-500', shadow: 'shadow-amber-500/20' } };
              const a = accentMap[f.accent as keyof typeof accentMap];
              return (
                <div key={i} className="card-glow bg-white/[0.03] rounded-2xl overflow-hidden backdrop-blur-sm flex flex-col">
                  <div className="px-6 pt-6 pb-4 border-b border-white/[0.05]">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${a.badge}`}>{f.level}</span>
                    <h3 className="font-[family-name:var(--font-space)] font-semibold text-lg text-white mt-3">{f.title}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-white/30">
                      <span><i className="far fa-clock mr-1"></i>{f.duration}</span>
                      {f.cpf && <span className="text-emerald-400 font-semibold text-xs"><i className="fas fa-check-circle mr-1"></i>CPF</span>}
                    </div>
                  </div>
                  <div className="px-6 py-5 flex-1">
                    <ul className="space-y-2.5">
                      {f.points.map((p, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm text-white/50">
                          <i className={`fas fa-check mt-0.5 text-xs ${a.check}`}></i>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="px-6 pb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-white">{f.price}</span>
                      <button className={`px-5 py-2.5 bg-gradient-to-r ${a.btn} text-white text-sm rounded-full font-semibold hover:opacity-90 transition shadow-lg ${a.shadow}`}>
                        S&apos;inscrire
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Agenda ─── */}
      <section id="agenda" className="py-28 px-6 relative noise">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/15 to-transparent pointer-events-none"></div>
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-400 mb-4 block">Calendrier</span>
            <h2 className="font-[family-name:var(--font-space)] text-4xl md:text-6xl font-bold text-white mb-6">Agenda 2026</h2>
            <p className="text-lg text-white/40 max-w-2xl mx-auto">Nos prochaines sessions en France métropolitaine et à La Réunion.</p>
          </div>
          <div className="space-y-3">
            {[
              { date: '17–19 Mai', lieu: 'Paris', formation: 'Éveil — Les Fondamentaux', places: 8, color: 'violet' },
              { date: '7–10 Juin', lieu: 'Lyon', formation: 'Navigation — Pratique Avancée', places: 5, color: 'cyan' },
              { date: '5–6 Juil.', lieu: 'Bruxelles', formation: 'Masterclass : Les Pendules au Travail', places: 12, color: 'amber' },
              { date: '23–29 Août', lieu: 'Saint-Pierre, La Réunion', formation: 'Retraite Immersive Réunion', places: 3, color: 'amber' },
              { date: '13–17 Sept.', lieu: 'Genève', formation: 'Maîtrise — Certification Praticien', places: 6, color: 'violet' },
              { date: '8–10 Nov.', lieu: 'Paris', formation: 'Éveil — Les Fondamentaux', places: 10, color: 'cyan' },
              { date: '6–9 Déc.', lieu: 'Saint-Denis, La Réunion', formation: 'Navigation — Pratique Avancée', places: 8, color: 'violet' },
            ].map((e, i) => {
              const dotColor = e.color === 'violet' ? 'bg-violet-500' : e.color === 'cyan' ? 'bg-cyan-500' : 'bg-amber-500';
              return (
                <div key={i} className="card-glow flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-0 p-5 bg-white/[0.03] rounded-xl backdrop-blur-sm">
                  <div className="md:w-44 shrink-0 flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full ${dotColor} shrink-0`}></span>
                    <span className="font-[family-name:var(--font-space)] font-bold text-white text-sm">{e.date}</span>
                  </div>
                  <div className="flex-1">
                    <span className="font-semibold text-white/90 text-sm">{e.formation}</span>
                    <span className="text-white/20 mx-2">•</span>
                    <span className="text-white/40 text-sm">{e.lieu}</span>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      e.places <= 4 ? 'bg-red-500/15 text-red-400' : 'bg-emerald-500/15 text-emerald-400'
                    }`}>
                      {e.places <= 4 ? `${e.places} places` : `${e.places} places`}
                    </span>
                    <button className="px-4 py-2 bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs rounded-full font-semibold hover:opacity-90 transition shadow-lg shadow-violet-600/20">
                      Réserver
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CPF ─── */}
      <section id="cpf" className="py-28 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950/50 via-[#07060e] to-cyan-950/30"></div>
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-violet-600/15 rounded-full blur-[120px] -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px]"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-4 block">Financement</span>
              <h2 className="font-[family-name:var(--font-space)] text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Financez avec le <span className="text-gradient-vibrant">CPF</span>
              </h2>
              <p className="text-white/40 text-lg leading-relaxed mb-8">
                Nos formations Niveau 1, 2 et 3 sont éligibles au Compte Personnel de Formation. Financez tout ou partie de votre parcours sans avance de frais.
              </p>
              <div className="space-y-4">
                {[
                  'Organisme certifié Qualiopi',
                  'Inscription via moncompteformation.gouv.fr',
                  'Accompagnement administratif inclus',
                  'Prise en charge jusqu\'à 100 %',
                ].map((t, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shrink-0 shadow-lg shadow-violet-600/20">
                      <i className="fas fa-check text-[10px] text-white"></i>
                    </div>
                    <span className="text-white/60 text-sm">{t}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="https://www.moncompteformation.gouv.fr" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-gradient-to-r from-violet-600 to-cyan-500 text-white rounded-full font-semibold hover:opacity-90 transition shadow-lg shadow-violet-600/30 text-sm">
                  Mon Compte Formation
                </a>
                <a href="#contact" className="px-6 py-3 border border-white/10 text-white/70 rounded-full font-medium hover:bg-white/[0.05] transition text-sm">
                  Nous contacter
                </a>
              </div>
            </div>
            <div className="card-glow bg-white/[0.03] backdrop-blur-sm rounded-2xl p-8">
              <h3 className="font-[family-name:var(--font-space)] font-semibold text-xl text-white mb-8">Comment ça marche ?</h3>
              <div className="space-y-6">
                {[
                  { step: '1', text: 'Vérifiez votre solde CPF sur moncompteformation.gouv.fr' },
                  { step: '2', text: 'Recherchez « Transurfing » dans le catalogue' },
                  { step: '3', text: 'Sélectionnez la session et validez votre inscription' },
                  { step: '4', text: 'Votre place est confirmée sous 48h' },
                ].map((s, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shrink-0 font-bold text-sm text-white shadow-lg shadow-violet-600/20">{s.step}</div>
                    <p className="text-white/50 pt-2 text-sm leading-relaxed">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Contact ─── */}
      <section id="contact" className="py-28 px-6 relative noise">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-950/10 to-transparent pointer-events-none"></div>
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-400 mb-4 block">Échangeons</span>
            <h2 className="font-[family-name:var(--font-space)] text-4xl md:text-6xl font-bold text-white mb-6">Contact</h2>
            <p className="text-lg text-white/40 max-w-2xl mx-auto">Une question sur nos formations, le financement ou l&apos;approche ?</p>
          </div>
          <div className="grid md:grid-cols-5 gap-8">
            <form className="md:col-span-3 card-glow bg-white/[0.03] backdrop-blur-sm rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider">Prénom</label>
                  <input type="text" placeholder="Jean" className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none text-sm text-white placeholder-white/20" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider">Nom</label>
                  <input type="text" placeholder="Dupont" className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none text-sm text-white placeholder-white/20" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider">Email</label>
                <input type="email" placeholder="jean.dupont@email.com" className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none text-sm text-white placeholder-white/20" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider">Sujet</label>
                <select className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none text-sm text-white/70">
                  <option>Renseignement formation</option>
                  <option>Financement CPF</option>
                  <option>Retraite à La Réunion</option>
                  <option>Partenariat / Presse</option>
                  <option>Autre</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider">Message</label>
                <textarea rows={5} placeholder="Votre message..." className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none text-sm text-white placeholder-white/20 resize-none"></textarea>
              </div>
              <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-cyan-500 text-white rounded-full font-semibold hover:opacity-90 transition shadow-lg shadow-violet-600/30">
                Envoyer le message
              </button>
            </form>
            <div className="md:col-span-2 space-y-8 pt-2">
              <div>
                <h4 className="font-[family-name:var(--font-space)] font-semibold text-white mb-3 text-sm">Siège — La Réunion</h4>
                <div className="space-y-2.5 text-sm text-white/40">
                  <p><i className="fas fa-map-marker-alt text-violet-400 mr-2 w-4 text-center"></i>Saint-Pierre, Île de La Réunion</p>
                  <p><i className="fas fa-envelope text-violet-400 mr-2 w-4 text-center"></i>contact@transurfing-centre.fr</p>
                  <p><i className="fas fa-phone text-violet-400 mr-2 w-4 text-center"></i>+262 693 XX XX XX</p>
                </div>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-space)] font-semibold text-white mb-3 text-sm">Antenne — Paris</h4>
                <div className="space-y-2.5 text-sm text-white/40">
                  <p><i className="fas fa-map-marker-alt text-cyan-400 mr-2 w-4 text-center"></i>Paris 11e, France</p>
                  <p><i className="fas fa-phone text-cyan-400 mr-2 w-4 text-center"></i>+33 1 XX XX XX XX</p>
                </div>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-space)] font-semibold text-white mb-3 text-sm">Suivez-nous</h4>
                <div className="flex gap-3">
                  {[
                    { icon: 'fa-facebook-f', href: '#' },
                    { icon: 'fa-instagram', href: '#' },
                    { icon: 'fa-youtube', href: '#' },
                    { icon: 'fa-linkedin-in', href: '#' },
                  ].map((s, i) => (
                    <a key={i} href={s.href} className="w-10 h-10 bg-white/[0.05] border border-white/[0.08] rounded-full flex items-center justify-center text-white/40 hover:bg-violet-500/20 hover:text-violet-400 hover:border-violet-500/30 transition">
                      <i className={`fab ${s.icon} text-sm`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="py-12 px-6 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-xs text-white/25">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-white font-bold text-xs">T</div>
            <span>© 2026 Centre Transurfing Francophone</span>
          </div>
          <p className="text-xs text-white/25">Saint-Pierre, La Réunion • Paris • Bruxelles • Genève</p>
          <div className="flex flex-col items-center p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-default" title="Développé à La Réunion">
            <div className="w-14 h-14 relative mb-2">
              <Image src="/images/reunion-drapeau.png" alt="La Réunion" fill className="object-contain" />
            </div>
            <div className="text-[#000080] text-[10px] font-black tracking-wider uppercase">C LU KE LA FÉ</div>
            <div className="mt-1.5 bg-[#377A33] text-white text-[8px] font-bold px-2 py-0.5 rounded shadow-sm">
              PRODUIT À LA RÉUNION
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
