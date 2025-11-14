'use client';

import { useState } from 'react';
import {
  BookOpen,
  TrendingUp,
  Target,
  Video,
  Search,
  Calendar,
  Award,
  Lightbulb,
  BarChart3,
  Users,
  Clock,
  Star
} from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('strategy');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-purple-600 dark:text-purple-400">
            🌙 Hindi Moral Stories - YouTube Domination Guide
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            सोने से पहले की कहानियों के साथ YouTube पर सफलता पाएं
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Navigation */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: 'strategy', label: 'Strategy', icon: Target },
            { id: 'content', label: 'Content Ideas', icon: Lightbulb },
            { id: 'seo', label: 'SEO & Optimization', icon: Search },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            { id: 'growth', label: 'Growth Hacks', icon: TrendingUp },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-gray-700'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Strategy Tab */}
        {activeTab === 'strategy' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-4 flex items-center gap-2">
                <Target size={28} />
                YouTube Domination Strategy
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                    1. Niche Positioning
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <Star className="text-yellow-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Target Audience:</strong> Adults & children seeking peaceful sleep with moral lessons</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Star className="text-yellow-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Unique Angle:</strong> Combine ASMR-style storytelling with traditional Hindi moral stories</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Star className="text-yellow-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Voice Style:</strong> Calm, soothing narration (10-15 minutes optimal)</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                    2. Content Pillars
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <BookOpen className="text-purple-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Panchatantra Stories:</strong> Classic tales with modern relevance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <BookOpen className="text-purple-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Akbar-Birbal:</strong> Wisdom stories</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <BookOpen className="text-purple-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Original Moral Stories:</strong> Contemporary situations with traditional values</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                    3. Upload Schedule
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <Calendar className="text-green-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Frequency:</strong> Daily uploads (7 videos/week)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Clock className="text-green-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Best Time:</strong> 8-10 PM IST (before bedtime)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Calendar className="text-green-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Consistency:</strong> Same time daily builds habit in audience</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                    4. Competitive Advantage
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <Award className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Quality Audio:</strong> Professional voice recording, no background noise</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Award className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Engaging Visuals:</strong> Animated illustrations, not static images</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Award className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                      <span><strong>Series Format:</strong> Create story series to boost binge-watching</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-3">🎯 Quick Win Strategy</h3>
              <p className="text-purple-100">
                Start with 30 pre-recorded videos before launch. Upload consistently for first 3 months
                without missing a day. This signals YouTube algorithm that you're a serious creator,
                increasing your chances of recommendation.
              </p>
            </div>
          </div>
        )}

        {/* Content Ideas Tab */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-4 flex items-center gap-2">
                <Lightbulb size={28} />
                100+ Content Ideas
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-purple-50 dark:bg-gray-700 rounded-lg p-4">
                  <h3 className="font-bold text-lg mb-3 text-purple-700 dark:text-purple-300">
                    Traditional Classics (30 videos)
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li>• प्यासा कौआ (Thirsty Crow)</li>
                    <li>• खरगोश और कछुआ (Hare & Tortoise)</li>
                    <li>• शेर और चूहा (Lion & Mouse)</li>
                    <li>• लोमड़ी और अंगूर (Fox & Grapes)</li>
                    <li>• चींटी और टिड्डा (Ant & Grasshopper)</li>
                    <li>• किसान और सांप (Farmer & Snake)</li>
                    <li>• सोने का अंडा देने वाली मुर्गी</li>
                    <li>• लकड़हारा और सुनहरी कुल्हाड़ी</li>
                    <li>• भेड़िया आया (The Boy Who Cried Wolf)</li>
                    <li>• तीन मछलियाँ (Three Fishes)</li>
                  </ul>
                </div>

                <div className="bg-blue-50 dark:bg-gray-700 rounded-lg p-4">
                  <h3 className="font-bold text-lg mb-3 text-blue-700 dark:text-blue-300">
                    Modern Moral Stories (40 videos)
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li>• मोबाइल की लत (Phone Addiction)</li>
                    <li>• सोशल मीडिया और दोस्ती</li>
                    <li>• ईमानदारी का फल</li>
                    <li>• माता-पिता का सम्मान</li>
                    <li>• समय की कीमत</li>
                    <li>• मेहनत का महत्व</li>
                    <li>• झूठ के परिणाम</li>
                    <li>• लालच बुरी बला है</li>
                    <li>• दोस्ती की अहमियत</li>
                    <li>• धैर्य का फल</li>
                  </ul>
                </div>

                <div className="bg-green-50 dark:bg-gray-700 rounded-lg p-4">
                  <h3 className="font-bold text-lg mb-3 text-green-700 dark:text-green-300">
                    Series Ideas (30 videos)
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li>• Akbar-Birbal Series (10 episodes)</li>
                    <li>• Tenali Raman Series (10 episodes)</li>
                    <li>• Panchatantra Series (10 episodes)</li>
                    <li>• Weekly Moral Monday</li>
                    <li>• Weekend Wisdom Stories</li>
                    <li>• Bedtime Bhagavad Gita Stories</li>
                    <li>• Animal Kingdom Tales</li>
                    <li>• Village Wisdom Stories</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                Story Structure Template
              </h3>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 space-y-3 text-gray-700 dark:text-gray-300">
                <p><strong>0:00-0:30</strong> - Intro: "नमस्कार दोस्तों, आज की कहानी है..."</p>
                <p><strong>0:30-2:00</strong> - Character Introduction & Setting</p>
                <p><strong>2:00-8:00</strong> - Main Story with Conflict</p>
                <p><strong>8:00-10:00</strong> - Resolution & Moral Lesson</p>
                <p><strong>10:00-10:30</strong> - Outro: "सीख: ..." + Call to action</p>
              </div>
            </div>
          </div>
        )}

        {/* SEO & Optimization Tab */}
        {activeTab === 'seo' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-4 flex items-center gap-2">
                <Search size={28} />
                SEO & Optimization Masterclass
              </h2>

              <div className="space-y-6">
                <div className="border-l-4 border-purple-500 pl-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                    Title Formula (Critical!)
                  </h3>
                  <div className="space-y-2 text-gray-700 dark:text-gray-300">
                    <p className="bg-purple-50 dark:bg-gray-700 p-3 rounded font-mono text-sm">
                      [Emotion] + [Story Type] + [Benefit] + [Hindi Keywords]
                    </p>
                    <p className="font-semibold">Examples:</p>
                    <ul className="space-y-2">
                      <li>✅ "प्यासा कौआ की कहानी | सोने से पहले | Hindi Moral Story for Sleep | Bedtime Stories"</li>
                      <li>✅ "ईमानदारी का फल | Motivational Story Hindi | नींद के लिए कहानी | Sleep Stories"</li>
                      <li>✅ "शेर और चूहा | Panchatantra Stories Hindi | सोने से पहले की कहानी | Kids Bedtime"</li>
                    </ul>
                  </div>
                </div>

                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                    High-Volume Keywords to Use
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 dark:bg-gray-700 p-4 rounded">
                      <h4 className="font-bold mb-2 text-blue-700 dark:text-blue-300">Primary Keywords:</h4>
                      <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                        <li>• Hindi moral stories</li>
                        <li>• सोने से पहले की कहानी</li>
                        <li>• Bedtime stories in Hindi</li>
                        <li>• Hindi kahaniyan</li>
                        <li>• नैतिक कहानियां</li>
                        <li>• Sleep stories Hindi</li>
                      </ul>
                    </div>
                    <div className="bg-green-50 dark:bg-gray-700 p-4 rounded">
                      <h4 className="font-bold mb-2 text-green-700 dark:text-green-300">Long-tail Keywords:</h4>
                      <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                        <li>• Hindi moral stories for sleep</li>
                        <li>• Panchatantra kahaniyan Hindi mein</li>
                        <li>• बच्चों की कहानियां सोने के लिए</li>
                        <li>• Short moral stories Hindi</li>
                        <li>• Akbar Birbal ki kahani Hindi</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                    Description Template
                  </h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded text-sm text-gray-700 dark:text-gray-300 space-y-2">
                    <p><strong>Line 1-2:</strong> Hook with story summary (150 chars)</p>
                    <p><strong>Line 3:</strong> "इस कहानी से सीख: [moral]"</p>
                    <p><strong>Line 4-5:</strong> Keywords naturally integrated</p>
                    <p className="bg-white dark:bg-gray-600 p-3 rounded mt-3">
                      <strong>Template:</strong><br/>
                      "आज की कहानी है [story name] - एक प्रेरक नैतिक कहानी जो आपको [benefit] सिखाएगी।
                      यह कहानी विशेष रूप से सोने से पहले सुनने के लिए बनाई गई है।<br/><br/>
                      🌙 इस कहानी से सीख: [moral lesson]<br/><br/>
                      📚 और भी कहानियां सुनें: [Playlist Link]<br/>
                      🔔 Subscribe करें: [Channel Link]<br/><br/>
                      #HindiMoralStories #BedtimeStories #SleepStories #हिंदीकहानी"
                    </p>
                  </div>
                </div>

                <div className="border-l-4 border-yellow-500 pl-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                    Tags Strategy (30 tags max)
                  </h3>
                  <div className="bg-yellow-50 dark:bg-gray-700 p-4 rounded">
                    <div className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
                      <p><strong>Mix of:</strong></p>
                      <ul className="space-y-1 ml-4">
                        <li>• 5 Broad tags (hindi stories, moral stories)</li>
                        <li>• 10 Specific tags (panchatantra, akbar birbal)</li>
                        <li>• 10 Long-tail tags (hindi moral stories for sleep)</li>
                        <li>• 5 Hindi tags (कहानी, नैतिक कहानी)</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-red-500 pl-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                    Thumbnail Formula
                  </h3>
                  <div className="bg-red-50 dark:bg-gray-700 p-4 rounded text-gray-700 dark:text-gray-300">
                    <ul className="space-y-2">
                      <li>✅ <strong>Large Hindi Text:</strong> 5-7 words max (40% of thumbnail)</li>
                      <li>✅ <strong>Bright Colors:</strong> Purple, Blue, Yellow backgrounds</li>
                      <li>✅ <strong>Character Focus:</strong> Main character in 50% of space</li>
                      <li>✅ <strong>Emotion:</strong> Show happiness, surprise, or curiosity</li>
                      <li>✅ <strong>Moon/Star Icons:</strong> Signal bedtime content</li>
                      <li>❌ Avoid text clutter, dark colors, complex backgrounds</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-4 flex items-center gap-2">
                <BarChart3 size={28} />
                Analytics & Success Metrics
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-gray-700 dark:to-gray-600 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-purple-700 dark:text-purple-300 mb-3">
                    Key Metrics to Track
                  </h3>
                  <div className="space-y-3 text-gray-700 dark:text-gray-300">
                    <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-3 rounded">
                      <span>Watch Time</span>
                      <span className="font-bold text-purple-600">Target: 50%+</span>
                    </div>
                    <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-3 rounded">
                      <span>CTR (Click-Through Rate)</span>
                      <span className="font-bold text-purple-600">Target: 8-12%</span>
                    </div>
                    <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-3 rounded">
                      <span>Avg View Duration</span>
                      <span className="font-bold text-purple-600">Target: 6+ min</span>
                    </div>
                    <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-3 rounded">
                      <span>Subscriber Growth</span>
                      <span className="font-bold text-purple-600">Target: 5%/week</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-100 to-teal-100 dark:from-gray-700 dark:to-gray-600 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-green-700 dark:text-green-300 mb-3">
                    Growth Milestones
                  </h3>
                  <div className="space-y-3 text-gray-700 dark:text-gray-300">
                    <div className="flex items-start gap-3">
                      <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">1</div>
                      <div>
                        <p className="font-bold">Month 1: Foundation</p>
                        <p className="text-sm">100-500 subscribers, 30 videos</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">3</div>
                      <div>
                        <p className="font-bold">Month 3: Momentum</p>
                        <p className="text-sm">1,000-5,000 subscribers, 90 videos</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">6</div>
                      <div>
                        <p className="font-bold">Month 6: Breakthrough</p>
                        <p className="text-sm">10,000+ subscribers, monetization</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">12</div>
                      <div>
                        <p className="font-bold">Year 1: Domination</p>
                        <p className="text-sm">50,000+ subscribers, top niche channel</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-gray-700 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-blue-700 dark:text-blue-300 mb-3">
                    What to Analyze Weekly
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">→</span>
                      <span>Which stories get highest retention?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">→</span>
                      <span>Which thumbnails get best CTR?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">→</span>
                      <span>What time gets most views?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">→</span>
                      <span>Which keywords drive traffic?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">→</span>
                      <span>Audience demographics & location</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-yellow-50 dark:bg-gray-700 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-yellow-700 dark:text-yellow-300 mb-3">
                    Optimization Actions
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">✓</span>
                      <span>Update old video titles with trending keywords</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">✓</span>
                      <span>A/B test thumbnails on top performers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">✓</span>
                      <span>Create playlists for binge-watching</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">✓</span>
                      <span>Add cards & end screens to all videos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">✓</span>
                      <span>Pin top comment asking for story requests</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Growth Hacks Tab */}
        {activeTab === 'growth' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-4 flex items-center gap-2">
                <TrendingUp size={28} />
                Advanced Growth Hacks
              </h2>

              <div className="space-y-6">
                <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg p-5">
                  <h3 className="text-xl font-bold mb-3">🔥 Viral Content Formula</h3>
                  <div className="space-y-2 text-red-50">
                    <p><strong>1. Emotional Hook:</strong> Start with surprising fact or question</p>
                    <p><strong>2. Pattern Interrupt:</strong> Every 2 minutes, add sound effect or visual change</p>
                    <p><strong>3. Cliffhanger Mid-roll:</strong> "लेकिन जो आगे हुआ वो किसी ने नहीं सोचा..."</p>
                    <p><strong>4. Call-Back:</strong> Reference previous stories to boost playlist views</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border-2 border-purple-300 dark:border-purple-700 rounded-lg p-5">
                    <h3 className="text-lg font-bold text-purple-700 dark:text-purple-300 mb-3 flex items-center gap-2">
                      <Users size={20} />
                      Community Building
                    </h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
                      <li>✅ Reply to ALL comments in first hour</li>
                      <li>✅ Heart 💖 every positive comment</li>
                      <li>✅ Pin a question asking for story suggestions</li>
                      <li>✅ Create "Viewer's Choice" series</li>
                      <li>✅ Feature best comments in community posts</li>
                      <li>✅ Weekly polls: "Which story next?"</li>
                      <li>✅ Thank top 10 commenters monthly</li>
                    </ul>
                  </div>

                  <div className="border-2 border-blue-300 dark:border-blue-700 rounded-lg p-5">
                    <h3 className="text-lg font-bold text-blue-700 dark:text-blue-300 mb-3 flex items-center gap-2">
                      <Video size={20} />
                      Content Multiplication
                    </h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
                      <li>📹 Create Shorts from best moments (30-60s)</li>
                      <li>📹 Make "Top 5" compilation videos monthly</li>
                      <li>📹 Behind-the-scenes: Your story creation process</li>
                      <li>📹 Reaction videos: Kids reacting to stories</li>
                      <li>📹 Collaboration with other Hindi channels</li>
                      <li>📹 Live storytelling sessions on weekends</li>
                      <li>📹 Audio-only podcast versions</li>
                    </ul>
                  </div>

                  <div className="border-2 border-green-300 dark:border-green-700 rounded-lg p-5">
                    <h3 className="text-lg font-bold text-green-700 dark:text-green-300 mb-3">
                      🎯 Cross-Platform Strategy
                    </h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
                      <li>• Instagram Reels: 30s story teasers</li>
                      <li>• Facebook Groups: Share in parenting groups</li>
                      <li>• Pinterest: Story illustrations as pins</li>
                      <li>• Spotify: Audio-only podcast format</li>
                      <li>• Telegram: Daily story notification channel</li>
                      <li>• WhatsApp Status: Story snippets</li>
                    </ul>
                  </div>

                  <div className="border-2 border-yellow-300 dark:border-yellow-700 rounded-lg p-5">
                    <h3 className="text-lg font-bold text-yellow-700 dark:text-yellow-300 mb-3">
                      💰 Monetization Strategies
                    </h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
                      <li>💵 YouTube Ad Revenue (after 1K subs)</li>
                      <li>💵 Channel Memberships (exclusive stories)</li>
                      <li>💵 Super Thanks & Super Chat in live streams</li>
                      <li>💵 Affiliate: Kids' books & audiobooks</li>
                      <li>💵 Sponsored content (educational brands)</li>
                      <li>💵 Create paid story collection ebook</li>
                      <li>💵 Merchandise: Story character products</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-3">
                    🚀 The 90-Day Domination Plan
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div className="bg-white dark:bg-gray-600 p-4 rounded">
                      <h4 className="font-bold text-purple-600 dark:text-purple-400 mb-2">Days 1-30: Foundation</h4>
                      <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                        <li>• Upload 30 videos (daily)</li>
                        <li>• Create 10 playlists</li>
                        <li>• Optimize all SEO</li>
                        <li>• Engage with similar channels</li>
                        <li>• Set up Instagram/Facebook</li>
                      </ul>
                    </div>
                    <div className="bg-white dark:bg-gray-600 p-4 rounded">
                      <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-2">Days 31-60: Acceleration</h4>
                      <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                        <li>• Continue daily uploads</li>
                        <li>• Start YouTube Shorts (5/week)</li>
                        <li>• First collaboration video</li>
                        <li>• Weekly community post</li>
                        <li>• Analyze & optimize top 10 videos</li>
                      </ul>
                    </div>
                    <div className="bg-white dark:bg-gray-600 p-4 rounded">
                      <h4 className="font-bold text-green-600 dark:text-green-400 mb-2">Days 61-90: Domination</h4>
                      <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                        <li>• Launch series format</li>
                        <li>• Weekly live storytelling</li>
                        <li>• Cross-promote everywhere</li>
                        <li>• Apply for monetization</li>
                        <li>• Plan next 90 days</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-3">🎯 Secret Weapon: The "Hook Library"</h3>
                  <p className="text-purple-100 mb-4">
                    Create a document with 50+ proven opening lines. Rotate these across videos:
                  </p>
                  <div className="grid md:grid-cols-2 gap-3 text-sm">
                    <div className="bg-white/10 rounded p-3">
                      <p>"क्या आप जानते हैं कि..."</p>
                      <p className="text-purple-200 text-xs">Works for educational angle</p>
                    </div>
                    <div className="bg-white/10 rounded p-3">
                      <p>"एक बार की बात है जब..."</p>
                      <p className="text-purple-200 text-xs">Classic, always works</p>
                    </div>
                    <div className="bg-white/10 rounded p-3">
                      <p>"आज आप सुनेंगे एक ऐसी कहानी..."</p>
                      <p className="text-purple-200 text-xs">Creates curiosity</p>
                    </div>
                    <div className="bg-white/10 rounded p-3">
                      <p>"यह कहानी बदल देगी आपकी सोच..."</p>
                      <p className="text-purple-200 text-xs">Bold promise hook</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 bg-gradient-to-r from-purple-700 to-blue-700 text-white rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">🎬 Ready to Dominate YouTube?</h2>
          <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
            Follow this complete strategy, stay consistent for 90 days, and you'll see exponential growth.
            Remember: Quality + Consistency + Smart SEO = YouTube Success!
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="bg-white/20 px-4 py-2 rounded-full">
              ✅ Daily Uploads
            </div>
            <div className="bg-white/20 px-4 py-2 rounded-full">
              ✅ SEO Optimization
            </div>
            <div className="bg-white/20 px-4 py-2 rounded-full">
              ✅ Community Engagement
            </div>
            <div className="bg-white/20 px-4 py-2 rounded-full">
              ✅ Cross-Platform Promotion
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
