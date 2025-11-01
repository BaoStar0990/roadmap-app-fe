import { Heart, MessageCircle, Share2, MoreVertical } from "lucide-react"

import chibi from "../../../assets/images/chibi.jpg"
import moto from "../../../assets/images/moto.jpg"

export default function FeedCard() {
  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-900 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <img src={chibi} alt="Lionel Messi" className="w-12 h-12 rounded-full object-cover" />
          <div>
            <h3 className="font-semibold text-white">Lionel Messi</h3>
            <p className="text-sm text-slate-400">23h</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-blue-400 font-medium hover:text-blue-300 transition">+ Follow</button>
          <button className="p-2 hover:bg-slate-800 rounded-full transition">
            <MoreVertical size={20} className="text-slate-400" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-4">
        <h2 className="text-2xl font-bold text-white mb-4">Title for a feed about roadmap</h2>

        <div className="space-y-3 text-slate-300 leading-relaxed">
          <p>
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem
            placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar
            vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc
            posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra
            inceptos himenaeos.
          </p>

          <p>
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem
            placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar
            vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc
            posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra
            inceptos himenaeos.
          </p>

          <p>
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem
            placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar
            vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc
            posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra
            inceptos himenaeos.
          </p>
        </div>

        {/* Image Section */}
        <div className="mt-6 rounded-2xl overflow-hidden">
          <img src={moto} alt="Roadmap image" className="w-full h-auto object-cover" />
        </div>

        {/* CTA Button */}
        <button className="w-full mt-4 bg-slate-700 hover:bg-slate-600 text-white font-medium py-3 rounded-full transition">
          Link to roadmap
        </button>
      </div>

      {/* Engagement Stats */}
      <div className="px-6 py-2 border-t border-slate-700 flex items-center justify-between text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            <span className="text-sm">😂</span>
            <span className="text-sm">💔</span>
            <span className="text-sm">❤️</span>
          </div>
          <span className="text-sm">999</span>
        </div>
        <span className="text-sm">999 comments</span>
      </div>

      {/* Action Buttons */}
      <div className="px-6 py-1 border-t border-slate-700 flex items-center justify-around">
        <button className="flex items-center gap-2 text-slate-400 hover:text-yellow-400 transition py-2 px-4 rounded hover:bg-slate-800/50 flex-1 justify-center">
          <Heart size={20} />
          <span className="text-sm font-medium">Like</span>
        </button>

        <button className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition py-2 px-4 rounded hover:bg-slate-800/50 flex-1 justify-center">
          <MessageCircle size={20} />
          <span className="text-sm font-medium">Comments</span>
        </button>

        <button className="flex items-center gap-2 text-slate-400 hover:text-green-400 transition py-2 px-4 rounded hover:bg-slate-800/50 flex-1 justify-center">
          <Share2 size={20} />
          <span className="text-sm font-medium">Share</span>
        </button>
      </div>
    </div>
  )
}
