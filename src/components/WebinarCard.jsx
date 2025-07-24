'use client';
import Link from 'next/link';
import { Calendar, Clock, Users, Play, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export function WebinarCard({ webinar, index }) {
  const getStatusBadge = (status) => {
    const badges = {
      upcoming: { text: 'Upcoming', color: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' },
      live: { text: 'Live Now', color: 'bg-gradient-to-r from-red-500 to-pink-600 text-white animate-pulse' },
      completed: { text: 'Available', color: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' }
    };
    return badges[status] || badges.upcoming;
  };

  const badge = getStatusBadge(webinar.status);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group"
    >
      <Link href={`/webinars/${webinar.slug}`}>
        <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden hover:border-[#c456f3]/40 transition-all duration-300 h-full backdrop-blur-sm">
          {/* Glowing effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#c456f3]/5 via-[#b5a4b5]/5 to-[#c456f3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* AI Sparkle Effect */}
          <div className="absolute top-4 right-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
            <Sparkles className="w-5 h-5 text-purple-400" />
          </div>

          {/* Image Container */}
          <div className="relative h-48 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent z-10" />
            <img
              src={webinar.image}
              alt={webinar.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            
            {/* Status Badge */}
            <div className="absolute top-4 left-4 z-20">
              <span className={`px-4 py-2 rounded-full text-sm font-bold backdrop-blur-md ${badge.color} border border-gray-500/30`}>
                {badge.text}
              </span>
            </div>
            
            {/* Featured Badge */}
            {webinar.featured && (
              <div className="absolute top-4 right-12 z-20">
                <span className="bg-gradient-to-r from-orange-500/90 to-yellow-500/90 text-white px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-md border border-orange-300/20">
                  Featured
                </span>
              </div>
            )}
            
            {/* Play Button for Completed */}
            {webinar.status === 'completed' && (
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                <div className="bg-white/90 rounded-full p-4 hover:bg-white transition-colors">
                  <Play className="w-8 h-8 text-slate-800" />
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Date and Meta */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center text-[#c456f3] text-sm">
                <Calendar className="w-4 h-4 mr-2" />
                {webinar.date}
              </div>
              <div className="flex items-center text-[#c456f3] text-sm">
                <Clock className="w-4 h-4 mr-1" />
                {webinar.duration}
              </div>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#c456f3] transition-colors duration-300 leading-tight">
              {webinar.title}
            </h3>

            {/* Subtitle */}
            <p className="text-gray-300 text-sm mb-6 leading-relaxed line-clamp-2">
              {webinar.subtitle}
            </p>

            {/* Speakers */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {webinar.speakers.slice(0, 3).map((speaker, idx) => (
                    <img
                      key={idx}
                      src={speaker.avatar}
                      alt={speaker.name}
                      className="w-10 h-10 rounded-full border-2 border-slate-800 object-cover"
                    />
                  ))}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-100">
                    {webinar.speakers[0].name}
                    {webinar.speakers.length > 1 && ` +${webinar.speakers.length - 1}`}
                  </div>
                  <div className="text-xs text-gray-400">
                    {webinar.speakers.length} Speaker{webinar.speakers.length > 1 ? 's' : ''}
                  </div>
                </div>
              </div>
              
              <ArrowRight className="w-6 h-6 text-[#c456f3] group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
            </div>
          </div>

          {/* Hover Glow Effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#c456f3]/0 via-[#b5a4b5]/0 to-[#c456f3]/0 group-hover:from-[#c456f3]/5 group-hover:via-[#b5a4b5]/5 group-hover:to-[#c456f3]/5 transition-all duration-300" />
        </div>
      </Link>
    </motion.div>
  );
}