import React from "react";

function MemberCard({ member, isLeadership = false }) {
  return (
    <article className={`group flex h-full flex-col justify-between rounded-xl border border-cyan-300/10 bg-slate-950/70 p-6 text-center shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-cyan-500/10 ${isLeadership ? "mx-auto max-w-sm" : ""}`}>
      <div>
        <div className="relative mb-5 inline-block">
          <img
            src={member.image}
            alt={`Portrait of ${member.name}`}
            loading="lazy"
            decoding="async"
            className="mx-auto h-36 w-36 rounded-xl border-2 border-cyan-300/20 object-cover shadow-lg transition-colors group-hover:border-cyan-300/50"
          />
          {isLeadership && (
            <span className="absolute -right-2 -top-2 rounded-md border border-cyan-200/20 bg-cyan-300 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-slate-950 shadow-md">
              {member.role}
            </span>
          )}
        </div>
        <h3 className="mb-1 text-xl font-bold tracking-wide text-white">{member.name}</h3>
        <p className="mb-3 text-sm font-bold uppercase tracking-tight text-cyan-300">{member.title}</p>
        <p className="mb-4 text-sm leading-relaxed text-slate-400">
          {member.specialization || member.department}
        </p>
      </div>
      {member.email && (
        <div className="mt-2 border-t border-cyan-300/10 pt-3">
          <a href={`mailto:${member.email}`} className="block break-all font-mono text-xs text-cyan-200/80 transition-colors hover:text-cyan-100">
            {member.email}
          </a>
        </div>
      )}
    </article>
  );
}

export default function Faculty() {
  const teamMembers = [
    {
      name: "Dr. Pushpalatha M",
      title: "Professor and Associate Chairperson, SOC",
      role: "Head",
      specialization: "Quantum Computing, Wireless Networks, Internet of Things and Data Analytics, Edge Computing",
      image: "./faculty/Pushpalatha.png",
      email: "pushpalm@srmist.edu.in",
    },
    {
      name: "Dr. Gayathri M",
      title: "Lab Coordinator & Associate Professor",
      role: "Coordinator",
      specialization: "Quantum Computing, Wireless Networks, Edge Computing",
      department: "Dept. of Computing Technologies",
      image: "./faculty/Gayathri.png",
      email: "gayathrm2@srmist.edu.in",
    },
    {
      name: "Mr. D. Jeevanandam",
      title: "Lab Programmer",
      role: "Programmer",
      department: "Dept. of Computing Technologies",
      image: "./faculty/Jeevanandam.jpeg",
      email: "jeevanad@srmist.edu.in",
    },
    {
      name: "Dr. Thilagavathy R",
      title: "Associate Professor",
      role: "Faculty",
      specialization: "Quantum Computing",
      image: "./faculty/Thilagavathy.png",
      email: "thilagavathy.r@example.com",
    },
    {
      name: "Dr. Raghavendra V",
      title: "Assistant Professor",
      role: "Faculty",
      specialization: "Quantum Algorithms",
      image: "./faculty/Raghavendra.png",
      email: "raghavendra.v@example.com",
    },
    {
      name: "Dr. Nalini S",
      title: "Assistant Professor",
      role: "Faculty",
      specialization: "Quantum Cryptography",
      image: "./faculty/Nalini.png",
      email: "nalini.s@example.com",
    },
    {
      name: "Dr. Manju A",
      title: "Assistant Professor",
      role: "Faculty",
      specialization: "Quantum Communication",
      image: "./faculty/Manju.png",
      email: "manju.a@example.com",
    },
  ];

  const head = teamMembers.find((member) => member.role === "Head");
  const coordinator = teamMembers.find((member) => member.role === "Coordinator");
  const programmer = teamMembers.find((member) => member.role === "Programmer");
  const facultyStaff = teamMembers.filter(
    (member) => !["Head", "Coordinator", "Programmer"].includes(member.role)
  );

  return (
    <section id="faculty" className="min-h-screen px-4 py-20">
      <div className="container mx-auto max-w-7xl">
        <header className="mx-auto mb-20 max-w-3xl text-center">
          <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">People behind the research</p>
          <h1 className="mb-4 text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">Our Research Team</h1>
          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-cyan-300" />
          <p className="text-lg leading-relaxed text-slate-400">
            A diverse group of quantum computing experts dedicated to pioneering global research and deep-tech education.
          </p>
        </header>

        {head && (
          <section className="mb-24">
            <h2 className="mb-8 text-center text-xl font-bold uppercase tracking-widest text-cyan-300">Head of the Laboratory</h2>
            <MemberCard member={head} isLeadership />
          </section>
        )}

        {coordinator && (
          <section className="mb-24">
            <h2 className="mb-8 text-center text-xl font-bold uppercase tracking-widest text-slate-300">Lab Coordinator</h2>
            <MemberCard member={coordinator} isLeadership />
          </section>
        )}

        {facultyStaff.length > 0 && (
          <section className="mb-24">
            <h2 className="mb-12 text-center text-2xl font-bold uppercase tracking-wide text-white">Faculty & Research Staff</h2>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {facultyStaff.map((member) => <MemberCard key={member.name} member={member} />)}
            </div>
          </section>
        )}

        {programmer && (
          <section className="mx-auto max-w-sm border-t border-cyan-300/10 pt-16">
            <h2 className="mb-8 text-center text-xl font-bold uppercase tracking-widest text-slate-300">Technical Support</h2>
            <MemberCard member={programmer} />
          </section>
        )}
      </div>
    </section>
  );
}
