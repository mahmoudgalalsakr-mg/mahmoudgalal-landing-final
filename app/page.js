"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Dumbbell, ShieldCheck, Target, Trophy, MessageCircle, Star, Calculator, ChevronDown, Share, Camera, Music, Play } from "lucide-react";

export default function MahmoudGalalLandingPage() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState(30);
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(85);
  const [activity, setActivity] = useState(1.55);
  const [goal, setGoal] = useState("cut");

  const calories = useMemo(() => {
    const bmr = gender === "male"
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;
    const tdee = bmr * Number(activity);
    const target = goal === "cut" ? tdee - 450 : goal === "bulk" ? tdee + 300 : tdee;
    return Math.max(1200, Math.round(target));
  }, [gender, age, height, weight, activity, goal]);

  const protein = Math.round(weight * 2.1);
  const fat = Math.round(weight * 0.8);
  const carbs = Math.max(0, Math.round((calories - protein * 4 - fat * 9) / 4));

  const whatsappText = encodeURIComponent("Hi Mahmoud, I want to apply for online coaching. Please share the packages.");
  const whatsappLink = `https://wa.me/00971555544809?text=${whatsappText}`;

  const packages = [
    {
      name: "Starter Shape-Up",
      price: "AED 499",
      desc: "For beginners who need structure, clean nutrition, and consistent progress.",
      features: ["Training plan", "Nutrition direction", "Weekly WhatsApp check-in", "Form correction notes"],
    },
    {
      name: "Transformation Coaching",
      price: "AED 899",
      desc: "For serious fat loss, muscle gain, and body recomposition.",
      features: ["Custom training split", "Macros and meal structure", "Weekly body review", "Progress adjustments"],
      highlighted: true,
    },
    {
      name: "Stage Prep / Men's Physique",
      price: "Apply First",
      desc: "For athletes preparing for competition with strict check-ins and detail work.",
      features: ["Contest prep roadmap", "Conditioning strategy", "Peak-week planning", "Posing and presentation notes"],
    },
  ];

  const faqs = [
    ["Is this for beginners?", "Yes. The plan can start from beginner level and progress based on your current body, lifestyle, and training history."],
    ["Do I need a gym?", "A gym is preferred for the best physique progress, but the plan can be adjusted if you have limited equipment."],
    ["Will I get a diet plan?", "You will get a structured nutrition approach based on your goal, calories, macros, and food preferences."],
    ["Is medical advice included?", "No. Coaching is fitness and lifestyle guidance only. Any medical condition should be reviewed with a qualified doctor."],
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0E] text-white">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0E]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div>
            <div className="text-xl font-black tracking-tight">Mahmoud Galal</div>
            <div className="text-xs uppercase tracking-[0.28em] text-[#00A8FF]">Men's Physique Coaching</div>
          </div>
          <a href={whatsappLink} className="hidden rounded-full bg-[#FF1F43] px-5 py-3 text-sm font-bold shadow-lg shadow-[#FF1F43]/20 transition hover:scale-105 md:inline-flex">
            Apply Now
          </a>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#00A8FF]/20 blur-3xl" />
        <div className="absolute -left-24 top-60 h-80 w-80 rounded-full bg-[#FF1F43]/20 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00A8FF]/40 bg-[#00A8FF]/10 px-4 py-2 text-sm font-semibold text-[#9DDAFF]">
              <Trophy size={18} /> Build a physique with discipline, not guessing.
            </div>
            <h1 className="text-4xl font-black leading-tight md:text-6xl">
              Transform Your Body With <span className="text-[#00A8FF]">Elite Online Coaching</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
              Personalized training, nutrition structure, weekly check-ins, and Men's Physique discipline designed to help you lose fat, build muscle, and look confident.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF1F43] px-6 py-4 font-black shadow-xl shadow-[#FF1F43]/25 transition hover:scale-105">
                Start Coaching <MessageCircle size={20} />
              </a>
              <a href="#packages" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 px-6 py-4 font-bold text-white/90 transition hover:bg-white/10">
                View Packages <ArrowRight size={20} />
              </a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              {["Custom Plans", "Weekly Check-ins", "Stage Mindset"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-sm font-bold text-white/80">{item}</div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#15151C] to-[#07070A] p-4 shadow-2xl">
              <div className="flex h-full items-center justify-center rounded-[1.5rem] border border-white/10 overflow-hidden">
                <video autoPlay muted loop className="w-full h-full object-cover">
                  <source src="/1.MP4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-[#00A8FF]" />
                <div>
                  <div className="font-black">Built for serious transformation</div>
                  <div className="text-sm text-white/65">Training • Nutrition • Accountability</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            [Target, "Goal-Based Plans", "Cutting, recomposition, muscle gain, or stage prep."],
            [Dumbbell, "Training System", "Progressive overload and exercise selection."],
            [Calculator, "Nutrition Control", "Calories, macros, and realistic meal structure."],
            [Star, "Weekly Review", "Check-ins to adjust and keep you accountable."],
          ].map(([Icon, title, desc]) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <Icon className="mb-4 text-[#00A8FF]" size={30} />
              <h3 className="text-lg font-black">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/65">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="calculator" className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-[#101017] p-6 md:grid-cols-2 md:p-10">
          <div>
            <div className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-[#00A8FF]">Free Tool</div>
            <h2 className="text-3xl font-black md:text-4xl">Quick Calories & Macros Calculator</h2>
            <p className="mt-4 text-white/70">A simple estimate to attract leads and show value before they apply for coaching.</p>
            <div className="mt-6 rounded-3xl bg-[#FF1F43]/10 p-5 text-sm leading-6 text-white/75">
              This is an estimate only. Real coaching should adjust based on check-ins, digestion, performance, sleep, and weekly progress photos.
            </div>
          </div>
          <div className="rounded-3xl bg-white/[0.04] p-5">
            <div className="grid grid-cols-2 gap-4">
              <label className="text-sm text-white/70">Gender<select value={gender} onChange={(e) => setGender(e.target.value)} className="mt-2 w-full rounded-xl bg-[#0B0B0E] p-3 text-white"><option value="male">Male</option><option value="female">Female</option></select></label>
              <label className="text-sm text-white/70">Goal<select value={goal} onChange={(e) => setGoal(e.target.value)} className="mt-2 w-full rounded-xl bg-[#0B0B0E] p-3 text-white"><option value="cut">Fat Loss</option><option value="maintain">Maintain</option><option value="bulk">Muscle Gain</option></select></label>
              <label className="text-sm text-white/70">Age<input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="mt-2 w-full rounded-xl bg-[#0B0B0E] p-3 text-white" /></label>
              <label className="text-sm text-white/70">Height cm<input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="mt-2 w-full rounded-xl bg-[#0B0B0E] p-3 text-white" /></label>
              <label className="text-sm text-white/70">Weight kg<input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="mt-2 w-full rounded-xl bg-[#0B0B0E] p-3 text-white" /></label>
              <label className="text-sm text-white/70">Activity<select value={activity} onChange={(e) => setActivity(Number(e.target.value))} className="mt-2 w-full rounded-xl bg-[#0B0B0E] p-3 text-white"><option value={1.2}>Low</option><option value={1.375}>Light</option><option value={1.55}>Moderate</option><option value={1.725}>High</option></select></label>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[['Calories', calories], ['Protein', `${protein}g`], ['Carbs', `${carbs}g`], ['Fat', `${fat}g`]].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-[#0B0B0E] p-4 text-center">
                  <div className="text-xl font-black text-[#00A8FF]">{value}</div>
                  <div className="mt-1 text-xs text-white/55">{label}</div>
                </div>
              ))}
            </div>
            <a href={whatsappLink} className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF1F43] px-5 py-4 font-black transition hover:scale-[1.02]">
              Send My Result on WhatsApp <MessageCircle size={19} />
            </a>
          </div>
        </div>
      </section>

      <section id="packages" className="mx-auto max-w-7xl px-5 py-14">
        <div className="mb-8 max-w-3xl">
          <div className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-[#00A8FF]">Coaching Packages</div>
          <h2 className="text-3xl font-black md:text-5xl">Choose your level. Start with a clear system.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {packages.map((pkg) => (
            <div key={pkg.name} className={`rounded-[2rem] border p-6 ${pkg.highlighted ? "border-[#00A8FF] bg-[#00A8FF]/10 shadow-2xl shadow-[#00A8FF]/10" : "border-white/10 bg-white/[0.04]"}`}>
              {pkg.highlighted && <div className="mb-4 inline-flex rounded-full bg-[#00A8FF] px-4 py-1 text-xs font-black text-black">Most Popular</div>}
              <h3 className="text-2xl font-black">{pkg.name}</h3>
              <div className="mt-3 text-3xl font-black text-[#D9B99B]">{pkg.price}</div>
              <p className="mt-3 min-h-16 text-sm leading-6 text-white/65">{pkg.desc}</p>
              <div className="mt-6 space-y-3">
                {pkg.features.map((f) => (
                  <div key={f} className="flex gap-3 text-sm text-white/80"><CheckCircle2 className="shrink-0 text-[#00A8FF]" size={18} />{f}</div>
                ))}
              </div>
              <a href={whatsappLink} className={`mt-7 flex items-center justify-center gap-2 rounded-2xl px-5 py-4 font-black ${pkg.highlighted ? "bg-[#FF1F43]" : "bg-white text-black"}`}>Apply Now <ArrowRight size={18} /></a>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 md:p-10">
          <div className="mb-8 text-center">
            <div className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-[#00A8FF]">Client Journey</div>
            <h2 className="text-3xl font-black md:text-4xl">How coaching works</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {["Apply", "Assessment", "Plan Delivery", "Weekly Check-in"].map((step, idx) => (
              <div key={step} className="rounded-3xl bg-[#0B0B0E] p-5 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#00A8FF] text-xl font-black text-black">{idx + 1}</div>
                <h3 className="font-black">{step}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{idx === 0 ? "Send your goal and details." : idx === 1 ? "Review body, routine, and lifestyle." : idx === 2 ? "Receive your training and nutrition structure." : "Adjust based on real progress."}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14">
        <div className="mb-8 text-center">
          <div className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-[#00A8FF]">FAQ</div>
          <h2 className="text-3xl font-black md:text-4xl">Before you apply</h2>
        </div>
        <div className="space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-black">{q}<ChevronDown className="transition group-open:rotate-180" size={20} /></summary>
              <p className="mt-3 leading-7 text-white/65">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-r from-[#00A8FF] to-[#FF1F43] p-[1px]">
          <div className="rounded-[2rem] bg-[#0B0B0E] p-8 text-center md:p-12">
            <h2 className="text-3xl font-black md:text-5xl">Ready to stop guessing?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/70">Apply for coaching and get a clear direction for training, nutrition, and accountability.</p>
            <a href={whatsappLink} className="mt-8 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF1F43] px-8 py-4 font-black shadow-xl shadow-[#FF1F43]/25 transition hover:scale-105">
              Apply on WhatsApp <MessageCircle size={20} />
            </a>
            <p className="mt-5 text-xs text-white/45">Fitness coaching is not medical advice. Consult a doctor before starting any program if you have a medical condition.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0B0B0E] py-8">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h3 className="text-lg font-black">Mahmoud Galal</h3>
              <p className="text-sm text-white/60">Men's Physique Coaching</p>
            </div>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/mahmoud.galal.mg" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-[#00A8FF] hover:text-[#00A8FF] hover:bg-[#00A8FF]/10">
                <Camera size={20} />
              </a>
              <a href="https://www.facebook.com/share/1Az1gDdaVe/" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-[#00A8FF] hover:text-[#00A8FF] hover:bg-[#00A8FF]/10">
                <Share size={20} />
              </a>
              <a href="https://www.tiktok.com/@mahmoud.galal.mg" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-[#00A8FF] hover:text-[#00A8FF] hover:bg-[#00A8FF]/10">
                <Music size={20} />
              </a>
              <a href="https://youtube.com/@mahmoudgalals" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-[#00A8FF] hover:text-[#00A8FF] hover:bg-[#00A8FF]/10">
                <Play size={20} />
              </a>
              <a href="https://www.snapchat.com/add/mahmoudgalal.mg" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-[#00A8FF] hover:text-[#00A8FF] hover:bg-[#00A8FF]/10">
                <Camera size={20} />
              </a>
            </div>
          </div>
          <div className="mt-6 border-t border-white/10 pt-6 text-center text-xs text-white/50">
            <p>&copy; 2025 Mahmoud Galal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
