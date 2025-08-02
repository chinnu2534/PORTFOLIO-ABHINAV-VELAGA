import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Mail, MapPin, Phone, Github, Linkedin, Download, ExternalLink, Code, Database, Shield, Brain, Award, GraduationCap } from 'lucide-react'
import './App.css'

function App() {
  const [isVisible, setIsVisible] = useState({})
  const [typedText, setTypedText] = useState('')
  const fullText = "AI/ML Developer & Cybersecurity Specialist"

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
      }
    }, 100)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }))
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const skills = {
    programming: ['Python', 'Java', 'SQL', 'JavaScript', 'C++'],
    aiml: ['TensorFlow', 'PyTorch', 'Deep Learning', 'Data Analytics', 'Tableau'],
    cybersecurity: ['Network Security', 'Cloud Security', 'SOC', 'Penetration Testing', 'Forensic Analysis'],
    tools: ['Git', 'Microsoft Office', 'Linux', 'Docker', 'AWS']
  }

  const experiences = [
    {
      company: 'Google',
      role: 'AI ML Developer Intern',
      period: 'Jun 2023 - Dec 2024',
      location: 'Chennai, India',
      achievements: [
        'Researched and optimized AI models using TensorFlow and PyTorch',
        'Designed data visualization solutions with Tableau',
        'Developed automated deployment libraries for AI applications',
        'Ensured compliance with design specifications and quality standards'
      ]
    },
    {
      company: 'Indian Space Research Organization (ISRO)',
      role: 'Cybersecurity Analyst Intern',
      period: 'Feb 2023 - Jul 2023',
      location: 'Srihari Kota, India',
      achievements: [
        'Utilized penetration testing tools to identify security weaknesses',
        'Coordinated security updates for critical systems',
        'Researched emerging cybersecurity threats and countermeasures',
        'Developed security protocols for corporate networks'
      ]
    },
    {
      company: 'Palo Alto',
      role: 'Cyber Security Developer Intern',
      period: 'Jan 2023 - Apr 2023',
      location: 'Hyderabad, India',
      achievements: [
        'Evaluated security control performance indicators',
        'Maintained security and disaster recovery documentation',
        'Investigated information security breaches',
        'Facilitated rapid incident response procedures'
      ]
    }
  ]

  const education = [
    {
      institution: 'University of North Carolina at Charlotte',
      degree: 'Master of Science, Computer Science',
      period: 'Mar 2024 - Present',
      gpa: '3.8'
    },
    {
      institution: 'RVR AND JC COLLEGE OF ENGINEERING',
      degree: 'Bachelor of Technology, Electrical And Electronics Engineering',
      period: '2018 - 2022',
      gpa: '8.9'
    }
  ]

  const certifications = [
    'Data Analytics - Google',
    'APSSDC-SIEMENS Project',
    'Electric Vehicle - SkillDzire',
    'Internet of Things - NPTEL',
    'Sensors and Actuators - NPTEL',
    'Cloud Computing - IBM',
    'Network Security - Palo Alto Networks',
    'SOC Security Operations Centre - Palo Alto Networks'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-50 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Manogna Devarapu
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
              <a href="#experience" className="hover:text-blue-400 transition-colors">Experience</a>
              <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
              <a href="#education" className="hover:text-blue-400 transition-colors">Education</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="absolute inset-0 opacity-50" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div className="text-center z-10 px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Manogna Devarapu
          </h1>
          <div className="text-xl md:text-2xl text-gray-300 mb-8 h-8">
            {typedText}<span className="animate-pulse">|</span>
          </div>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Experienced software developer with advanced training in AI/ML and cybersecurity, 
            passionate about creating innovative solutions and enhancing network security.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3">
              <Mail className="mr-2 h-4 w-4" />
              Contact Me
            </Button>
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 px-8 py-3">
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 px-6 transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                I'm a motivated software developer with advanced training in computer science and a solid foundation 
                in delivering high-quality software solutions. My expertise spans across AI/ML development, 
                cybersecurity, and full-stack development.
              </p>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                With hands-on experience at leading organizations like Google, ISRO, and Palo Alto Networks, 
                I bring a unique perspective that combines cutting-edge technology with robust security practices.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-blue-600/20 text-blue-400 border-blue-400/30">AI/ML Expert</Badge>
                <Badge className="bg-purple-600/20 text-purple-400 border-purple-400/30">Cybersecurity</Badge>
                <Badge className="bg-green-600/20 text-green-400 border-green-400/30">Full Stack</Badge>
                <Badge className="bg-orange-600/20 text-orange-400 border-orange-400/30">Research</Badge>
              </div>
            </div>
            <div className="relative">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-full flex items-center justify-center">
                <div className="w-60 h-60 bg-gradient-to-br from-slate-800 to-slate-700 rounded-full flex items-center justify-center">
                  <Code className="w-20 h-20 text-blue-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={`py-20 px-6 bg-black/20 transition-all duration-1000 ${isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-white">{exp.role}</CardTitle>
                      <CardDescription className="text-blue-400 text-lg font-semibold">{exp.company}</CardDescription>
                    </div>
                    <div className="text-right text-sm text-gray-400">
                      <div>{exp.period}</div>
                      <div className="flex items-center mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {exp.location}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="text-gray-300 flex items-start">
                        <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-20 px-6 transition-all duration-1000 ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Code className="mr-2 h-5 w-5 text-blue-400" />
                  Programming
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.programming.map((skill, index) => (
                    <Badge key={index} className="bg-blue-600/20 text-blue-400 border-blue-400/30">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Brain className="mr-2 h-5 w-5 text-purple-400" />
                  AI/ML
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.aiml.map((skill, index) => (
                    <Badge key={index} className="bg-purple-600/20 text-purple-400 border-purple-400/30">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Shield className="mr-2 h-5 w-5 text-green-400" />
                  Cybersecurity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.cybersecurity.map((skill, index) => (
                    <Badge key={index} className="bg-green-600/20 text-green-400 border-green-400/30">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Database className="mr-2 h-5 w-5 text-orange-400" />
                  Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.tools.map((skill, index) => (
                    <Badge key={index} className="bg-orange-600/20 text-orange-400 border-orange-400/30">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Certifications */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-center mb-8 text-white">Certifications</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert, index) => (
                <Card key={index} className="bg-slate-800/30 border-slate-700 hover:bg-slate-800/50 transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-center">
                      <Award className="mr-3 h-5 w-5 text-yellow-400" />
                      <span className="text-gray-300">{cert}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className={`py-20 px-6 bg-black/20 transition-all duration-1000 ${isVisible.education ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Education
          </h2>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-white flex items-center">
                        <GraduationCap className="mr-2 h-5 w-5 text-blue-400" />
                        {edu.institution}
                      </CardTitle>
                      <CardDescription className="text-gray-300 text-lg">{edu.degree}</CardDescription>
                    </div>
                    <div className="text-right text-sm text-gray-400">
                      <div>{edu.period}</div>
                      {edu.gpa && <div className="text-green-400 font-semibold">GPA: {edu.gpa}</div>}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 px-6 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            I'm always open to discussing new opportunities and interesting projects.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Mail className="mx-auto h-8 w-8 text-blue-400 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                <p className="text-gray-300">manognadevarapu@gmail.com</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <MapPin className="mx-auto h-8 w-8 text-purple-400 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Location</h3>
                <p className="text-gray-300">North Carolina, Charlotte, USA</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Phone className="mx-auto h-8 w-8 text-green-400 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Phone</h3>
                <p className="text-gray-300">+1 (704) 280-09</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center space-x-6">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </Button>
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
              <Linkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
              <ExternalLink className="mr-2 h-4 w-4" />
              Portfolio
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-black/40 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Manogna Devarapu. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

