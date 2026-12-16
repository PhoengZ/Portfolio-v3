import { getResumes } from "@/lib/resumes";

export default async function ResumeLinks() {
  const resumes = await getResumes();

  if (resumes.length === 0) {
    return <p className="text-gray-600 font-medium">Resumes are currently unavailable.</p>;
  }

  return (
    <div className="flex flex-wrap justify-center md:justify-start gap-4">
      {resumes.map((resume) => (
        <a
          key={resume.slug}
          href={resume.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-6 py-3 font-bold rounded-full shadow-lg border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 active:scale-95 text-lg inline-block ${
            resume.isDefault
              ? "bg-green-500 text-white border-green-600 hover:bg-green-600"
              : "bg-white text-green-700 border-green-500 hover:bg-green-50"
          }`}
        >
          {resume.label} Resume
        </a>
      ))}
    </div>
  );
}
