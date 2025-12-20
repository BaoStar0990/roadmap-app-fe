import { useState } from "react";
import { IoCloseSharp, IoSparkles } from "react-icons/io5";
import { FaRobot, FaMagic, FaLightbulb } from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi2";
import axios from "axios";
import type { AIGeneratedRoadmapResponse } from "../../types/dto/ai.dto";

interface AIGenerateRoadmapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerated: (roadmap: AIGeneratedRoadmapResponse) => void;
}

type DifficultyLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

const EXAMPLE_PROMPTS = [
  "Lộ trình học Java Backend Developer từ cơ bản đến nâng cao",
  "Lộ trình học React.js cho người mới bắt đầu",
  "Lộ trình học Machine Learning và AI",
  "Lộ trình học DevOps và Cloud Computing",
  "Lộ trình học Full-stack Web Development",
];

const DIFFICULTY_OPTIONS: { value: DifficultyLevel; label: string }[] = [
  { value: "BEGINNER", label: "Cơ bản" },
  { value: "INTERMEDIATE", label: "Trung cấp" },
  { value: "ADVANCED", label: "Nâng cao" },
];

function AIGenerateRoadmapModal({
  isOpen,
  onClose,
  onGenerated,
}: AIGenerateRoadmapModalProps) {
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [maxNodes, setMaxNodes] = useState(15);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("BEGINNER");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError("Vui lòng nhập chủ đề cho roadmap");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const response = await axios.post<AIGeneratedRoadmapResponse>(
        `${import.meta.env.VITE_ROADMAP_AI_SERVICE}/roadmap/generate`,
        {
          topic: topic.trim(),
          description: description.trim() || `Lộ trình học ${topic.trim()} từ cơ bản đến làm việc thực tế`,
          maxNodes,
          difficulty,
        }
      );
      
      onGenerated(response.data);
      onClose();
      setTopic("");
      setDescription("");
      setMaxNodes(15);
      setDifficulty("BEGINNER");
    } catch (err) {
      console.error("Error generating roadmap:", err);
      setError("Có lỗi xảy ra khi tạo roadmap. Vui lòng thử lại.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExampleClick = (example: string) => {
    // Extract topic from example prompt
    const topicMatch = example.match(/Lộ trình học (.+?)(?:\s+từ|\s+cho|$)/);
    if (topicMatch) {
      setTopic(topicMatch[1]);
      setDescription(example);
    } else {
      setTopic(example);
    }
    setError(null);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[119]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[120] w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-6 py-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <FaRobot className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-white text-xl font-bold flex items-center gap-2">
                    Tạo Roadmap với AI
                    <HiOutlineSparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
                  </h2>
                  <p className="text-white/80 text-sm">
                    Mô tả roadmap bạn muốn học, AI sẽ tạo cho bạn
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                <IoCloseSharp className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
            {/* Topic Input */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FaMagic className="w-4 h-4 text-purple-500" />
                Chủ đề Roadmap <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  setError(null);
                }}
                placeholder="Ví dụ: Java Backend Developer, React.js, Machine Learning..."
                className={`w-full rounded-xl border-2 px-4 py-3 text-sm focus:ring-4 outline-none transition-all ${
                  error
                    ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                    : "border-gray-200 focus:border-purple-500 focus:ring-purple-100"
                }`}
                disabled={isGenerating}
              />
              {error && (
                <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                  <span>⚠️</span> {error}
                </p>
              )}
            </div>

            {/* Description Input */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FaLightbulb className="w-4 h-4 text-amber-500" />
                Mô tả chi tiết <span className="text-gray-400 text-xs">(tùy chọn)</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mô tả mục tiêu học tập, trình độ hiện tại, hoặc yêu cầu đặc biệt..."
                rows={3}
                className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm focus:ring-4 focus:border-purple-500 focus:ring-purple-100 outline-none transition-all resize-none"
                disabled={isGenerating}
              />
            </div>

            {/* Settings Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* Max Nodes */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Số lượng Node (5-30)
                </label>
                <input
                  type="number"
                  min={5}
                  max={30}
                  value={maxNodes}
                  onChange={(e) => setMaxNodes(Math.min(30, Math.max(5, parseInt(e.target.value) || 15)))}
                  className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm focus:ring-4 focus:border-purple-500 focus:ring-purple-100 outline-none transition-all"
                  disabled={isGenerating}
                />
              </div>

              {/* Difficulty */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Độ khó
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                  className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm focus:ring-4 focus:border-purple-500 focus:ring-purple-100 outline-none transition-all bg-white"
                  disabled={isGenerating}
                >
                  {DIFFICULTY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Example Prompts */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <FaLightbulb className="w-4 h-4 text-amber-500" />
                Gợi ý cho bạn
              </label>
              <div className="flex flex-wrap gap-2">
                {EXAMPLE_PROMPTS.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => handleExampleClick(example)}
                    disabled={isGenerating}
                    className="px-3 py-2 text-xs bg-gray-100 hover:bg-purple-100 hover:text-purple-700 rounded-lg transition-colors border border-transparent hover:border-purple-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Tips */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-100">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <IoSparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-purple-900">
                    Mẹo để có roadmap tốt hơn
                  </p>
                  <ul className="text-xs text-purple-700 mt-1 space-y-1">
                    <li>• Nhập chủ đề rõ ràng và cụ thể</li>
                    <li>• Chọn độ khó phù hợp với trình độ hiện tại</li>
                    <li>• Số lượng node nên từ 10-20 để dễ theo dõi</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              disabled={isGenerating}
              className="px-5 py-2.5 rounded-xl text-gray-600 hover:bg-gray-200 transition-colors font-medium disabled:opacity-50"
            >
              Hủy
            </button>
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !topic.trim()}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Đang tạo...</span>
                </>
              ) : (
                <>
                  <HiOutlineSparkles className="w-5 h-5" />
                  <span>Tạo Roadmap</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default AIGenerateRoadmapModal;
