import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin, Github, Download, ArrowRight, Database, BarChart3, Code2, Cpu, GraduationCap, BriefcaseBusiness } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const skills = [
  {
    title: "Data Science & Analyse",
    icon: <BarChart3 className="w-6 h-6" />,
    items: ["Python", "R", "R Shiny", "SQL", "Statistiques", "Machine Learning"]
  },
  {
    title: "Data Engineering",
    icon: <Database className="w-6 h-6" />,
    items: ["HDFS", "Hive", "Spark", "Kafka", "ETL", "Data Lake"]
  },
  {
    title: "Développement & Outils",
    icon: <Code2 className="w-6 h-6" />,
    items: ["Git", "Dashboards", "Automatisation", "API", "Visualisation", "Reporting"]
  },
  {
    title: "Industrie & Fiabilité",
    icon: <Cpu className="w-6 h-6" />,
    items: ["Données industrielles", "Qualité", "Optimisation", "Maintenance", "Aide à la décision"]
  }
];

const projects = [
  {
    title: "Applications R Shiny pour la fiabilité",
    tags: ["R", "R Shiny", "SNCF", "Data Science"],
    context: "Participation à un projet de développement logiciel en collaboration avec la SNCF, dans une équipe data science et fiabilité.",
    results: ["Généralisation d’un module R Shiny", "Création d’un template réutilisable", "Amélioration de la structure logicielle"]
  },
  {
    title: "Valorisation de données industrielles",
    tags: ["Python", "Statistiques", "Data Analysis", "Industrie"],
    context: "Analyse et exploitation de données industrielles afin de mieux comprendre les processus de production et soutenir les décisions métier.",
    results: ["Analyse de données massives", "Modélisation statistique", "Restitution claire des résultats"]
  },
  {
    title: "Dashboards interactifs de suivi",
    tags: ["R Shiny", "Reporting", "Visualisation", "KPI"],
    context: "Conception d’interfaces de visualisation pour suivre des indicateurs clés et faciliter l’interprétation des données.",
    results: ["Tableaux de bord interactifs", "Indicateurs métiers lisibles", "Support à la prise de décision"]
  }
];

const experiences = [
  {
    title: "Ingénieur Data",
    company: "ArcelorMittal",
    period: "Expérience actuelle / récente",
    type: "Data & Industrie",
    points: [
      "Valorisation de données industrielles pour améliorer le suivi et la compréhension des processus.",
      "Développement de solutions analytiques et de dashboards pour faciliter la prise de décision.",
      "Travail sur des problématiques de modélisation statistique, traitement de données et performance industrielle."
    ],
    tags: ["Python", "Data", "Industrie", "Dashboards"]
  },
  {
    title: "Développeur R / R Shiny",
    company: "Phimeca — Projet en collaboration avec la SNCF",
    period: "Mars 2024 - Août 2024",
    type: "Stage",
    points: [
      "Participation à un projet de développement logiciel au sein d’une équipe data science et fiabilité.",
      "Généralisation d’un module et d’un template R Shiny pour des applications métier.",
      "Contribution à la structuration du code, à la réutilisabilité des composants et à la qualité des livrables."
    ],
    tags: ["R", "R Shiny", "SNCF", "Fiabilité"]
  }
];

const education = [
  "Master en Mathématiques — Université Clermont Auvergne",
  "Master en Études Numériques et Statistiques Publiques — ENSP / Lille",
  "Diplôme en Mathématiques Pures — Université Libanaise"
];

const softSkills = ["Esprit analytique", "Rigueur", "Autonomie", "Communication", "Collaboration", "Curiosité scientifique"];

export default function PortfolioGhadiAwad() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#accueil" className="font-bold text-xl tracking-tight">
            <span className="text-cyan-400">G</span>A
          </a>
          <div className="hidden md:flex gap-6 text-sm text-slate-300">
            <a href="#apropos" className="hover:text-cyan-400">À propos</a>
            <a href="#competences" className="hover:text-cyan-400">Compétences</a>
            <a href="#projets" className="hover:text-cyan-400">Projets</a>
            <a href="#experiences" className="hover:text-cyan-400">Expériences</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </div>
          <Button className="rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold">
            <Download className="w-4 h-4 mr-2" /> CV
          </Button>
        </div>
      </nav>

      <section id="accueil" className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-cyan-400 font-medium mb-4">Ingénieur Data | Data Science | R Shiny</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Ghadi Awad
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed mb-8">
            Ingénieur data spécialisé dans l’analyse de données, la modélisation statistique et le développement d’outils interactifs pour transformer les données en décisions concrètes.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projets">
              <Button className="rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-6">
                Voir mes projets <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
            <a href="#contact">
              <Button variant="outline" className="rounded-2xl border-slate-600 text-slate-100 hover:bg-slate-800 px-6 py-6">
                Me contacter
              </Button>
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 rounded-[2rem] blur-3xl" />
            <Card className="relative bg-slate-900 border-slate-800 rounded-[2rem] shadow-2xl overflow-hidden">
              <CardContent className="p-8">
                <div className="h-72 rounded-3xl bg-gradient-to-br from-slate-800 via-slate-900 to-cyan-950 flex items-center justify-center border border-slate-700">
                  <div className="text-center">
                    <div className="w-28 h-28 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center mx-auto mb-4">
                      <span className="text-4xl font-bold text-cyan-300">GA</span>
                    </div>
                    <p className="text-slate-300">Photo professionnelle à ajouter ici</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                  <div className="bg-slate-800 rounded-2xl p-4">
                    <p className="text-2xl font-bold text-cyan-400">Data</p>
                    <p className="text-xs text-slate-400">Analyse</p>
                  </div>
                  <div className="bg-slate-800 rounded-2xl p-4">
                    <p className="text-2xl font-bold text-cyan-400">R</p>
                    <p className="text-xs text-slate-400">Shiny</p>
                  </div>
                  <div className="bg-slate-800 rounded-2xl p-4">
                    <p className="text-2xl font-bold text-cyan-400">BI</p>
                    <p className="text-xs text-slate-400">KPI</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>

      <section id="apropos" className="bg-slate-900/60 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <p className="text-cyan-400 font-medium mb-2">À propos</p>
            <h2 className="text-4xl font-bold">Découvrez mon parcours</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="bg-slate-950 border-slate-800 rounded-3xl">
              <CardContent className="p-6">
                <BriefcaseBusiness className="w-8 h-8 text-cyan-400 mb-4" />
                <h3 className="text-xl font-bold mb-3 text-slate-100">Profil</h3>
                <p className="text-slate-300 leading-relaxed">
                  Je travaille sur des sujets data à forte valeur métier, avec une approche orientée analyse, industrialisation et restitution claire des résultats.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-slate-950 border-slate-800 rounded-3xl">
              <CardContent className="p-6">
                <GraduationCap className="w-8 h-8 text-cyan-400 mb-4" />
                <h3 className="text-xl font-bold mb-3 text-slate-100">Formation</h3>
                <ul className="space-y-3 text-slate-300">
                  {education.map((item) => <li key={item}>• {item}</li>)}
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-slate-950 border-slate-800 rounded-3xl">
              <CardContent className="p-6">
                <Cpu className="w-8 h-8 text-cyan-400 mb-4" />
                <h3 className="text-xl font-bold mb-3 text-slate-100">Objectif</h3>
                <p className="text-slate-300 leading-relaxed">
                  Contribuer à des projets data ambitieux, notamment dans l’industrie, la fiabilité, l’aide à la décision et la valorisation des données métiers.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-wrap gap-3 mt-8">
            {softSkills.map((skill) => (
              <span key={skill} className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-sm">{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="competences" className="py-20 max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-cyan-400 font-medium mb-2">Compétences</p>
          <h2 className="text-4xl font-bold">Mon stack technique</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <Card key={skill.title} className="bg-slate-900 border-slate-800 rounded-3xl hover:border-cyan-500/50 transition">
              <CardContent className="p-6">
                <div className="text-cyan-400 mb-4">{skill.icon}</div>
                <h3 className="font-bold text-lg mb-4 text-slate-100">{skill.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span key={item} className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full">{item}</span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="projets" className="bg-slate-900/60 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <p className="text-cyan-400 font-medium mb-2">Projets</p>
            <h2 className="text-4xl font-bold">Réalisations principales</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.title} className="bg-slate-950 border-slate-800 rounded-3xl">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-slate-100">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => <span key={tag} className="text-xs bg-cyan-500/10 text-cyan-300 px-3 py-1 rounded-full">{tag}</span>)}
                  </div>
                  <p className="text-slate-300 mb-5 leading-relaxed">{project.context}</p>
                  <h4 className="text-sm font-semibold text-slate-200 mb-2">Résultats clés</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {project.results.map((r) => <li key={r}>• {r}</li>)}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="experiences" className="py-20 max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-cyan-400 font-medium mb-2">Parcours</p>
          <h2 className="text-4xl font-bold">Expériences professionnelles</h2>
        </div>
        <div className="space-y-6">
          {experiences.map((exp) => (
            <Card key={exp.title} className="bg-slate-900 border-slate-800 rounded-3xl">
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-100">{exp.title}</h3>
                    <p className="text-cyan-400 font-medium">{exp.company}</p>
                  </div>
                  <div className="text-left md:text-right text-slate-400">
                    <p>{exp.period}</p>
                    <p className="text-sm">{exp.type}</p>
                  </div>
                </div>
                <ul className="space-y-2 text-slate-300 mb-5">
                  {exp.points.map((p) => <li key={p}>• {p}</li>)}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => <span key={tag} className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full">{tag}</span>)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-slate-900/60 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-cyan-400 font-medium mb-2">Contact</p>
          <h2 className="text-4xl font-bold mb-4">Travaillons ensemble</h2>
          <p className="text-slate-300 text-lg mb-8">
            Vous avez un projet data, une opportunité ou une collaboration à proposer ? Je suis disponible pour échanger.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-left">
            <Card className="bg-slate-950 border-slate-800 rounded-3xl">
              <CardContent className="p-5 flex gap-3 items-center">
                <Mail className="w-5 h-5 text-cyan-400" />
                <span className="text-slate-300">email@exemple.com</span>
              </CardContent>
            </Card>
            <Card className="bg-slate-950 border-slate-800 rounded-3xl">
              <CardContent className="p-5 flex gap-3 items-center">
                <Linkedin className="w-5 h-5 text-cyan-400" />
                <span className="text-slate-300">LinkedIn</span>
              </CardContent>
            </Card>
            <Card className="bg-slate-950 border-slate-800 rounded-3xl">
              <CardContent className="p-5 flex gap-3 items-center">
                <MapPin className="w-5 h-5 text-cyan-400" />
                <span className="text-slate-300">France</span>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 flex justify-center gap-4">
            <Button className="rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold">
              <Mail className="w-4 h-4 mr-2" /> Me contacter
            </Button>
            <Button variant="outline" className="rounded-2xl border-slate-600 text-slate-100 hover:bg-slate-800">
              <Github className="w-4 h-4 mr-2" /> GitHub
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-6 text-center text-slate-500 text-sm">
        © 2026 Ghadi Awad. Tous droits réservés.
      </footer>
    </div>
  );
}
