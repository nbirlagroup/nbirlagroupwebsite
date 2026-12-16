// ===== EDIT HERE: all site content & settings live in this file =====
window.CFG={
  whatsapp:"91XXXXXXXXXX",            // country code + number, no + or spaces
  phone:"+91 XXXXX XXXXX", email:"info@nbirlagroup.com",
  address:"Office address to be added",
  instagram:"https://instagram.com/nbirlagroup",
  formEndpoint:"",   // Google Apps Script URL from backend/SETUP.md (enquiries are saved to your Google Sheet)
  mapEmbed:""        // Google Maps embed URL for Contact page
};
const AM=["Landscaped garden","Gated community","Grand entrance gate","Cement concrete roads","Electricity infrastructure","Secured campus","Walking track","Seating area","Kids play zone","Premium lifestyle amenities"];
const AM2=["Grand entrance gate","24/7 gated security","Lush landscaped gardens","Wide cement concrete roads","Underground electricity & streetlights","Walking & jogging tracks","Kids’ play zone","Seating & gazebos","Utility & service zones","Clubhouse & lifestyle amenities","Rainwater harvesting","Demarcated plot boundaries"];
const T="Residential & Commercial Plots";
// status: completed | ongoing | upcoming.  size/area/count: fill in when known (shows “On request” if empty)
window.DATA={
hero:[
 {h:"Building Tomorrow.<br>Rooted in Trust.",s:"Premium Residential & Commercial Spaces across Madhya Pradesh"},
 {h:"Om Meadows.<br>Coming to Omkareshwar.",s:"Our upcoming plotted community in the pilgrimage town of Omkareshwar.",cta:"Explore Om Meadows →",href:"project.html?id=om-meadows"},
 {h:"Step Inside<br>Your Future.",s:"Thoughtfully planned communities across Madhya Pradesh",film:1}],
projects:[
 {id:"om-meadows",name:"Om Meadows",city:"Omkareshwar",status:"upcoming",lbl:"Upcoming",feat:1,type:T,tag:"Omkareshwar’s upcoming address",amen:[...AM2,"Gazebo"],usp:[],size:"",area:"",count:"",rera:"",dist:"",map:""},
 {id:"sunder-nagar-sirali",name:"Sunder Nagar Sirali",city:"Sirali",status:"ongoing",lbl:"Under construction",type:T,tag:"An address beyond expectations",size:"800 – 1,500 sq ft",amen:["Gazebo","Grand entrance gate","24/7 gated security","Lush landscaped gardens","Wide cement concrete roads","Electrification & streetlights","Walking & jogging tracks","Kids’ play zone","Seating & gazebos","Proper drainage system","Lifestyle amenities","Demarcated plot boundaries"],usp:["Grand entrance gate","Landscaped avenues","Water-feature entry"],plotmap:1,ba:1},
 {id:"dhyan-singh-solanki-residency",name:"Dhyan Singh Solanki Residency",city:"Sanawad",status:"ongoing",lbl:"Under construction",type:T,tag:"Planned plots in Sanawad",size:"400 – 1,500 sq ft",dist:"3–5 min away from everywhere",map:"https://maps.app.goo.gl/Ykz2tHNUVSCmQ6S1A",amen:["Gazebo","Grand entrance gate","24/7 gated security","Lush landscaped gardens","Wide cement concrete roads","Electrification & streetlights","Proper drainage system","Lifestyle amenities","Demarcated plot boundaries"],usp:["Rapid & robust development, built to high quality standards","Easy access to the city, with upcoming direct link to the Indore–Ichhapur Highway","Secure living in a well-maintained community"]},
 {id:"narendra-heritage",name:"Narendra Heritage",city:"Khandwa",status:"ongoing",lbl:"Under construction",type:T,tag:"Heritage living in Khandwa",amen:AM2},
 {id:"vistara-valley",name:"Vistara Valley",city:"Khargone",status:"ongoing",lbl:"Under construction",type:T,tag:"Valley-view plots in Khargone",amen:["Amphitheatre","Landscaped garden","Service area","Gated community","Grand entrance gate","Electricity infrastructure","Cement concrete roads","Secured campus","Walking track","Seating area","Kids’ play zone","Gazebo","Premium lifestyle amenities"]},
 {id:"govinda-green",name:"Govinda Green Phase 2",city:"Sanawad",status:"completed",lbl:"Sold out",type:T,tag:"Completed & sold out",size:"800 – 1,200 sq ft",dist:"3–5 min away from everywhere",amen:["Phase 2",...AM],usp:["Rapid & robust, high-quality construction","Easy access to the city, with upcoming link to the Indore–Ichhapur Highway","Secure living in a well-maintained community"]},
 {id:"venkatesh-villa",name:"Venkatesh Villa",city:"Sanawad",status:"completed",lbl:"Sold out",type:T,tag:"Sanawad’s most premium address",rera:"P-SNW-25-5567",dist:"3–5 min away from everywhere",amen:AM,usp:["Exceptional value growth and rental-yield potential","Sanawad’s most premium address","Strategic highway connectivity","Concealed underground electrification","Landscaped green spaces"]},
 {id:"shri-sukhdev-residency",name:"Shree Sukhdev Residency",city:"Sanawad",status:"completed",lbl:"Sold out",type:T,tag:"Completed & sold out",rera:"P-OTH-23-4015",dist:"2–5 min away from everywhere",amen:["Landscaped garden","Service area","Gated community","Grand entrance gate","Cement concrete roads","Electricity infrastructure","Secured campus","Walking track","Seating area","Kids’ play zone","Premium lifestyle amenities"],usp:[]},
 {id:"sukhnivas-residency",name:"Sukhnivas Residency",city:"Dudgaon",status:"completed",lbl:"Few units left",type:T,tag:"Completed — limited units available",dist:"1–2 km away from everywhere",amen:["Landscaped gardens","Gated community","Grand entrance gate","Cement concrete roads","Electricity infrastructure","Secured campus","Walking track","Seating area","Kids’ play zone","Underground electricity & streetlights"],usp:["Choose commercial plots, residential plots, or both","Commercial plots on the main road, peaceful residential plots at the rear","Ready to build: paved roads, electricity, water and drainage","100% legal & approved with clear title","Built-in footfall for commercial plots","Gated security with boundary wall and streetlights"]},
 {id:"maharaja-bhanu-prakash-river-view-estate",name:"Maharaja Bhanu Prakash River View Estate",city:"Pachore",status:"completed",lbl:"Sold out",type:T,tag:"Pachore’s largest residential project",dist:"2–3 km away from everywhere",amen:["Gazebo","Landscaped garden","Service area","Gated community","Grand entrance gate","Overhead water tank","STP (sewage treatment plant)","Electricity infrastructure","Shiv temple","Cement concrete roads","Secured campus","Walking track","Seating area","Kids’ play zone","Premium lifestyle amenities"],usp:["Pachore’s largest and most successful residential project","Expansive landscaped garden with walking paths","Directly on the highway","High ROI and strong resale demand"]}],
// map pins (lat/lon). Dudgaon: add exact coordinates to show its pin.
places:{Sanawad:{lat:22.175,lon:76.063},Omkareshwar:{lat:22.245,lon:76.150},Sirali:{lat:22.152,lon:77.062},Khandwa:{lat:21.826,lon:76.352},Khargone:{lat:21.823,lon:75.611},Pachore:{lat:23.717,lon:76.717},Dudgaon:null},
why:[
 {i:"✓",t:"Trusted Legacy of Excellence",d:"14+ years shaping emerging cities across Madhya Pradesh."},
 {i:"⌖",t:"Strategic Locations",d:"Developments in fast-growing cities of Madhya Pradesh."},
 {i:"◆",t:"Quality & Timely Delivery",d:"Focused on quality, transparency, and timely execution."},
 {i:"☺",t:"A Growing Community",d:"Well-planned communities built for better living."}],
news:[
 {tag:"Launch",t:"Om Meadows — coming soon to Omkareshwar",s:"Register your interest"},
 {tag:"Destination",t:"Omkareshwar: MP’s most underrated destination",s:"Read more"},
 {tag:"Insights",t:"The next real estate opportunity might not be a metro",s:"Read more"}],
time:[{y:"14+",t:"Years of experience",d:"Shaping emerging cities across MP."},{y:"50+",t:"Delivered developments",d:"Residential, commercial & township."},{y:"MP",t:"Emerging cities",d:"Sanawad, Khandwa, Khargone, Pachore, Sirali, Omkareshwar."},{y:"Next",t:"Upcoming launches",d:"Om Meadows, Omkareshwar."}],
testimonials:[],  // client to provide: {n:"Name",c:"City",q:"Quote"} — section hides while empty
plotData:{},      // real plots: {"sunder-nagar-sirali":[{n:"1",s:1200,t:"available"},…]}
growth:[]         // verified data: {y:"2022",v:40} — chart hides while empty
};
