import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import UploadForm from '../components/UploadForm';
import ImagePreview from '../components/ImagePreview';
import PromptBox from '../components/PromptBox';
import RecommendationPanel from '../components/RecommendationPanel';
import ResultGallery from '../components/ResultGallery';
import LoadingSpinner from '../components/LoadingSpinner';
import Footer from '../components/Footer';
import { generateHairstyles, recommendHairstyles } from '../services/api';

export default function Home() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [prompt, setPrompt] = useState('');
  const [loadingRecommend, setLoadingRecommend] = useState(false);
  const [loadingGenerate, setLoadingGenerate] = useState(false);
  const [recommendationData, setRecommendationData] = useState(null);
  const [generatedResults, setGeneratedResults] = useState([]);
  const [error, setError] = useState('');

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.');
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(objectUrl);
    setError('');
  };

  const handleRecommend = async () => {
    if (!selectedFile) {
      setError('Please upload a photo before analyzing.');
      return;
    }

    try {
      setLoadingRecommend(true);
      setError('');
      const data = await recommendHairstyles(selectedFile);
      setRecommendationData(data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Recommendation failed. Please try again.');
    } finally {
      setLoadingRecommend(false);
    }
  };

  const handleGenerate = async () => {
    if (!selectedFile) {
      setError('Please upload a photo before generating hairstyles.');
      return;
    }

    try {
      setLoadingGenerate(true);
      setError('');
      const data = await generateHairstyles(selectedFile, prompt, 4);
      setGeneratedResults(data.generated_images || []);
    } catch (err) {
      setError(err.response?.data?.detail || 'Generation failed. Please try again.');
    } finally {
      setLoadingGenerate(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_28%),linear-gradient(135deg,_#020617_0%,_#0f172a_50%,_#020617_100%)] text-slate-100">
      <Navbar />
      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 lg:px-8">
        <section className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950/80 shadow-2xl shadow-black/20">
          <div className="grid gap-8 p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.35em] text-cyan-300">AI hairstyle studio</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Discover fresh hairstyle ideas from your face photo.
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-slate-400">
                Upload a single portrait, add a prompt if you want, and get hairstyle recommendations plus multiple generated style variations in seconds.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={handleRecommend}
                  disabled={loadingRecommend || !selectedFile}
                  className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loadingRecommend ? 'Analyzing...' : 'Analyze / Recommend'}
                </button>
                <button
                  onClick={handleGenerate}
                  disabled={loadingGenerate || !selectedFile}
                  className="rounded-full border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loadingGenerate ? 'Generating...' : 'Generate Hairstyles'}
                </button>
              </div>
              {loadingRecommend && <div className="mt-4"><LoadingSpinner label="Analyzing your photo..." /></div>}
              {loadingGenerate && <div className="mt-4"><LoadingSpinner label="Generating tailored hairstyle versions..." /></div>}
            </div>
            <div className="space-y-4">
              <UploadForm selectedFile={selectedFile} onFileChange={handleFileChange} error={error} />
              <ImagePreview previewUrl={previewUrl} />
            </div>
          </div>
        </section>

        <section id="upload" className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <PromptBox prompt={prompt} setPrompt={setPrompt} />
          <RecommendationPanel data={recommendationData} />
        </section>

        <ResultGallery items={generatedResults} />
      </main>
      <Footer />
    </div>
  );
}
