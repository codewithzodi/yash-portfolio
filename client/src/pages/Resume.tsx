import { Printer, Download, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function Resume() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans p-8">
      {/* Controls - Hidden in print */}
      <div className="no-print fixed top-6 right-6 flex gap-4 z-50">
        <Link href="/">
          <button className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded shadow hover:bg-black transition-colors">
            <ArrowLeft size={16} /> Back to Portfolio
          </button>
        </Link>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition-colors"
        >
          <Printer size={16} /> Print / Save PDF
        </button>
      </div>

      {/* Resume Content */}
      <div className="max-w-4xl mx-auto bg-white shadow-xl print:shadow-none p-12 print:p-0">
        {/* Header */}
        <header className="border-b-2 border-gray-900 pb-6 mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-wide text-gray-900 mb-2">Yash Kumar</h1>
            <p className="text-lg text-gray-600 font-medium">Python Developer | DevOps | AI | Cybersecurity</p>
          </div>
          <div className="text-right text-sm text-gray-600 space-y-1">
            <p>+91 8448918860</p>
            <p>kumar.yash200430@gmail.com</p>
            <p>linkedin.com/in/codewithzodi</p>
            <p>Ghaziabad, India</p>
          </div>
        </header>

        {/* Summary */}
        <section className="mb-8">
          <h2 className="text-xl font-bold uppercase border-b border-gray-300 pb-1 mb-3">Professional Summary</h2>
          <p className="text-gray-700 leading-relaxed text-justify">
            Aspiring DevOps Engineer with strong foundations in Python, Go, and Cloud Computing (AWS, Azure, GCP). 
            Skilled in AI-powered systems, CI/CD pipelines, and automating workflows. Passionate about building 
            reliable, scalable, and secure tech solutions.
          </p>
        </section>

        {/* Skills */}
        <section className="mb-8">
          <h2 className="text-xl font-bold uppercase border-b border-gray-300 pb-1 mb-3">Technical Skills</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-bold text-sm text-gray-800">Programming</p>
              <p className="text-gray-700 text-sm">Python, Go (Golang), C, SQL, TypeScript</p>
            </div>
            <div>
              <p className="font-bold text-sm text-gray-800">DevOps & Cloud</p>
              <p className="text-gray-700 text-sm">AWS, Azure, GCP, Docker, Kubernetes, CI/CD, Linux</p>
            </div>
            <div>
              <p className="font-bold text-sm text-gray-800">AI & Machine Learning</p>
              <p className="text-gray-700 text-sm">YOLOv8, OpenCV, NLP, Gemini API, TensorFlow</p>
            </div>
            <div>
              <p className="font-bold text-sm text-gray-800">Tools & Platforms</p>
              <p className="text-gray-700 text-sm">Git, GitHub, VS Code, Power BI, Tableau, Pterodactyl</p>
            </div>
          </div>
        </section>

        {/* Experience / Projects */}
        <section className="mb-8">
          <h2 className="text-xl font-bold uppercase border-b border-gray-300 pb-1 mb-3">Projects</h2>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-lg text-gray-900">Zod Cloud</h3>
                <span className="text-sm text-gray-600 italic">Jan 2026 – Present</span>
              </div>
              <p className="text-sm text-gray-700 mb-1 font-medium">VPS Hosting Automation Platform</p>
              <ul className="list-disc list-outside ml-4 text-sm text-gray-700 space-y-1">
                <li>Developed automated VPS provisioning system using TSX and Python backends.</li>
                <li>Integrated MySQL for reliable data persistence and user management.</li>
                <li>Implemented secure payment gateway integration for subscription billing.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-lg text-gray-900">Roamy: AI & Blockchain Travel Assistant</h3>
                <span className="text-sm text-gray-600 italic">Jun 2025 – Dec 2025</span>
              </div>
              <p className="text-sm text-gray-700 mb-1 font-medium">Smart Travel Planner</p>
              <ul className="list-disc list-outside ml-4 text-sm text-gray-700 space-y-1">
                <li>Leveraged Gemini API for personalized travel itinerary generation via NLP.</li>
                <li>Integrated blockchain technology for a secure rewards and loyalty program.</li>
                <li>Led the team in architecture design and API integration strategies.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-lg text-gray-900">Intelligent CCTV Surveillance</h3>
                <span className="text-sm text-gray-600 italic">Jan 2025 – Jun 2025</span>
              </div>
              <p className="text-sm text-gray-700 mb-1 font-medium">Real-time Object Detection System</p>
              <ul className="list-disc list-outside ml-4 text-sm text-gray-700 space-y-1">
                <li>Built a computer vision system using Python and YOLOv8 for live monitoring.</li>
                <li>Optimized detection algorithms for low-latency performance on edge devices.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-8">
          <h2 className="text-xl font-bold uppercase border-b border-gray-300 pb-1 mb-3">Education</h2>
          <div>
            <div className="flex justify-between items-baseline">
              <h3 className="font-bold text-gray-900">B.Tech in Computer Engineering</h3>
              <span className="text-sm text-gray-600">2022 – 2026</span>
            </div>
            <p className="text-gray-700">Vishwakarma University</p>
            <p className="text-sm text-gray-600 mt-1">CGPA: 7.8</p>
          </div>
        </section>

        {/* Certifications */}
        <section>
          <h2 className="text-xl font-bold uppercase border-b border-gray-300 pb-1 mb-3">Certifications</h2>
          <ul className="grid grid-cols-2 gap-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-gray-400">•</span> IBM IT Fundamentals for Cybersecurity
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400">•</span> Programming with Google Go (UC Irvine)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400">•</span> Fundamentals of Computer Network Security
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
