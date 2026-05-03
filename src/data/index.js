// src/data/index.js

export const DREAMERS = [
  { id:1, name:"APJ Abdul Kalam",    loc:"Rameswaram, India",     story:"Sold newspapers at dawn. Built India's space & missile program. Became its 11th President.",       lat:9.3,  lon:79.3,  color:"#00FFB2" },
  { id:2, name:"Elon Musk",          loc:"Pretoria, S. Africa",   story:"Dreamed of rockets as a child. Arrived in North America broke. Built Tesla, SpaceX and more.",     lat:-25.7,lon:28.2,  color:"#FFB347" },
  { id:3, name:"Frederick Douglass", loc:"Rochester, USA",        story:"Born into slavery. Secretly taught himself to read. Became the voice that changed a nation.",      lat:43.1, lon:-77.6, color:"#9B5DE5" },
  { id:4, name:"Akio Morita",        loc:"Osaka, Japan",          story:"Built Sony from post-war rubble into a $70B global technology empire.",                            lat:34.6, lon:135.5, color:"#00FFB2" },
  { id:5, name:"Steve Jobs",         loc:"Menlo Park, USA",       story:"Adopted. Dropped out. Fired from his company. Came back and made it the most valuable on Earth.", lat:37.4, lon:-122.1,color:"#FFB347" },
  { id:6, name:"J.K. Rowling",       loc:"London, UK",            story:"Single mother on welfare. Rejected 12 times. Wrote Harry Potter in cafés. Changed the world.",    lat:51.5, lon:-0.1,  color:"#9B5DE5" },
  { id:7, name:"Haile Gebrselassie", loc:"Addis Ababa, Ethiopia", story:"Ran barefoot to school every day. Broke 25 world records. Won Olympic gold.",                    lat:9.0,  lon:38.7,  color:"#FF6B9D" },
  { id:8, name:"Arfa Karim",         loc:"Karachi, Pakistan",     story:"Youngest Microsoft Certified Professional on Earth at age 9.",                                    lat:24.9, lon:67.0,  color:"#00FFB2" },
]

export const STORIES = [
  { name:"APJ Abdul Kalam",  quote:"Dream is not what you see in sleep. It is the thing that doesn't let you sleep.",      tag:"#ZeroResources", accent:"#00FFB2", emoji:"🚀", bio:"Son of a boat owner. Sold newspapers before school. Built India's missiles & space program. Became the nation's 11th President." },
  { name:"J.K. Rowling",     quote:"Rock bottom became the solid foundation on which I rebuilt my life.",                   tag:"#AgainstAllOdds",accent:"#9B5DE5", emoji:"✨", bio:"Single mother on welfare. Rejected 12 times. Wrote in Edinburgh cafés. Created history's most-read story." },
  { name:"Elon Musk",        quote:"When something is important enough, you do it even if the odds aren't in your favor.",  tag:"#FirstGen",      accent:"#FFB347", emoji:"⚡", bio:"Arrived nearly penniless. Taught himself aerospace engineering. Built the most disruptive companies in history simultaneously." },
  { name:"Malala Yousafzai", quote:"One child, one teacher, one book, one pen can change the world.",                      tag:"#AgainstAllOdds",accent:"#FF6B9D", emoji:"📚", bio:"Shot by extremists for demanding education. Survived. At 17 became the youngest Nobel Peace Prize laureate on Earth." },
  { name:"Nick Vujicic",     quote:"If I fail, I try again. And again. And again.",                                        tag:"#BornDifferent", accent:"#00FFB2", emoji:"💪", bio:"Born without arms or legs. Traveled to 57 countries inspiring tens of millions to never give up." },
  { name:"Oprah Winfrey",    quote:"The biggest adventure you can take is to live the life of your dreams.",               tag:"#ZeroResources", accent:"#FFB347", emoji:"🌟", bio:"Born in rural poverty. Abused. Fired as 'unfit for TV.' Became the first Black female billionaire in US history." },
]

export const STORY_TAGS = ["All","#ZeroResources","#AgainstAllOdds","#FirstGen","#BornDifferent"]

export const QUOTES = [
  { text:"You have to dream before your dreams can come true.",                                     author:"APJ Abdul Kalam",  color:"#00FFB2" },
  { text:"It always seems impossible until it is done.",                                            author:"Nelson Mandela",   color:"#FFB347" },
  { text:"Imagination is more important than knowledge. Imagination encircles the world.",          author:"Albert Einstein",  color:"#9B5DE5" },
  { text:"We must believe that we are gifted for something, and that this thing must be attained.", author:"Marie Curie",      color:"#FF6B9D" },
  { text:"Stay hungry. Stay foolish.",                                                              author:"Steve Jobs",       color:"#00FFB2" },
  { text:"Out beyond ideas of wrongdoing and rightdoing, there is a field. I'll meet you there.",  author:"Rumi",             color:"#9B5DE5" },
]

export const WALL_NOTES = [
  { id:1,  text:"Become the first doctor in my family",             name:"Priya",  color:"#FFB347", fires:47,  rotate:"-2deg"   },
  { id:2,  text:"Build a school in my village in Kenya",            name:"Amara",  color:"#00FFB2", fires:89,  rotate:"1.5deg"  },
  { id:3,  text:"Write a novel that makes people feel less alone",  name:"Marcus", color:"#9B5DE5", fires:62,  rotate:"-1deg"   },
  { id:4,  text:"Run a marathon on every continent",                name:"Yuki",   color:"#FF6B9D", fires:35,  rotate:"2deg"    },
  { id:5,  text:"Create tech that helps blind people see",          name:"Lena",   color:"#00FFB2", fires:128, rotate:"-1.5deg" },
  { id:6,  text:"Start from zero and hire 100 people",             name:"Carlos", color:"#FFB347", fires:73,  rotate:".5deg"   },
  { id:7,  text:"Perform at Carnegie Hall one day",                name:"Aisha",  color:"#9B5DE5", fires:41,  rotate:"-.5deg"  },
  { id:8,  text:"Launch a rocket. Literally.",                     name:"Dev",    color:"#00FFB2", fires:156, rotate:"1deg"    },
  { id:9,  text:"Break the poverty cycle in my family forever",    name:"Kezia",  color:"#FF6B9D", fires:94,  rotate:"-2.5deg" },
  { id:10, text:"Travel to every country before 30",               name:"Theo",   color:"#FFB347", fires:57,  rotate:"2.5deg"  },
  { id:11, text:"Cure a disease nobody has cured yet",             name:"Neha",   color:"#9B5DE5", fires:211, rotate:"-1deg"   },
  { id:12, text:"Teach a million kids to code",                    name:"Kwame",  color:"#00FFB2", fires:88,  rotate:"1.5deg"  },
]

export const ROADMAP = [
  { phase:"Phase 1", status:"live",     title:"Dream Ignition",   desc:"AI coaching, the WebGL globe, and the dream wall. Live and growing.",                                icon:"🔥" },
  { phase:"Phase 2", status:"building", title:"Dream Circles",    desc:"Private groups where dreamers meet weekly to share progress and hold each other accountable.",       icon:"🌀" },
  { phase:"Phase 3", status:"planned",  title:"Dream Mentors",    desc:"Verified mentors available for 1:1 calls matched by dream type and industry.",                      icon:"🎯" },
  { phase:"Phase 4", status:"planned",  title:"Dream Milestones", desc:"Public achievement tracking. Log progress, earn badges, get celebrated when you level up.",         icon:"🏆" },
  { phase:"Phase 5", status:"planned",  title:"Dream Fund",       desc:"Micro-grants funded by the community. Peer-voted. Zero bureaucracy.",                               icon:"💎" },
  { phase:"Phase 6", status:"future",   title:"IRL Events",       desc:"BEYOND Gatherings worldwide. Real humans, real stories, real energy.",                              icon:"🌍" },
]

export const IDEAS = [
  { emoji:"💬", title:"Dream Threads",    desc:"Reddit-style threads where dreamers post updates and cheer each other on."              },
  { emoji:"🎙️", title:"Audio Drops",      desc:"Record a 60-second voice note about your dream. Human voice builds deeper connection." },
  { emoji:"📊", title:"Dream Dashboard",  desc:"Personal analytics: step tracking, community score, and dream evolution over time."     },
  { emoji:"🔔", title:"Daily Nudge",      desc:"Opt-in morning push: one quote and one micro-action for your specific dream."           },
  { emoji:"🤝", title:"Dream Partners",   desc:"Get matched with someone who has a similar dream for weekly accountability."            },
  { emoji:"🌐", title:"Multilingual",     desc:"Full translation into 20+ languages. Dreams don't speak only English."                 },
  { emoji:"📱", title:"BEYOND App",       desc:"Native iOS + Android app with offline mode, push nudges, and a home screen widget."    },
  { emoji:"🎨", title:"Dream Visualizer", desc:"AI generates a unique artwork of your dream. Download, share, and frame it."           },
]
