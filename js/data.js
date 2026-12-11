// ===== EDIT HERE: all site content & settings live in this one file =====
window.CFG={
  whatsapp:"91XXXXXXXXXX",            // country code + number, no + or spaces
  phone:"+91 XXXXX XXXXX", email:"info@nbirlagroup.com",
  address:"Office address to be added",
  instagram:"https://instagram.com/nbirlagroup",
  formEndpoint:"",                    // Formspree URL (https://formspree.io/f/xxxx). Empty = enquiries open WhatsApp
  mapEmbed:""                         // Google Maps embed URL for Contact page
};
window.DATA={
hero:[
 {h:"Building Tomorrow.<br>Rooted in Trust.",s:"Premium Residential & Commercial Spaces across Madhya Pradesh"},
 {h:"Step Inside<br>Your Future.",s:"Thoughtfully planned communities across Madhya Pradesh",film:1},
 {h:"An Address Beyond Expectations.",s:"Sunder Nagar Sirali — launching on 18th October"}],
// status: ongoing | upcoming | completed   cat: plots | villas | homes
projects:[
 {id:"sunder-nagar-sirali",name:"Sunder Nagar Sirali",type:"Premium Plots",cat:"plots",city:"Sirali",status:"ongoing",launch:"18 October",tag:"An Address Beyond Expectations",hl:["Grand entrance gate","Landscaped avenues","Water-feature entry"],plots:1,ba:1},
 {id:"govinda-green",name:"Govinda Green",type:"Residential Plots",cat:"plots",city:"Madhya Pradesh",status:"ongoing",launch:"TBA",tag:"Thoughtfully planned plots",hl:["Planned layout"]},
 {id:"venkatesh-villa",name:"Venkatesh Villa",type:"Luxury Villas",cat:"villas",city:"Madhya Pradesh",status:"ongoing",launch:"TBA",tag:"Luxury living, well planned",hl:["Luxury villas"]},
 {id:"shri-sukhdev-residency",name:"Shri Sukhdev Residency",type:"Modern Homes",cat:"homes",city:"Madhya Pradesh",status:"ongoing",launch:"TBA",tag:"Modern homes for better living",hl:["Modern homes"]},
 {id:"dhyan-singh-solanki-residency",name:"Dhyan Singh Solanki Residency",type:"Residential Plots",cat:"plots",city:"Sanawad",status:"upcoming",launch:"Coming soon",tag:"Planned plots in Sanawad",hl:["Planned layout"]}],
amen:["Grand entrance gate","Landscaped avenues","Water feature","Park"],            // TODO: confirm with client
locAdv:["Well connected to the city","Schools & hospitals nearby","Markets nearby"],  // TODO: add real distances
cities:[{n:"Indore",x:110,y:115},{n:"Bhopal",x:185,y:105},{n:"Sirali",x:165,y:138},{n:"Sanawad",x:120,y:152},{n:"Omkareshwar",x:98,y:170}],
why:[
 {i:"✓",t:"Trusted Legacy of Excellence",d:"14+ years shaping emerging cities across Madhya Pradesh."},
 {i:"⌖",t:"Strategic Locations",d:"Developments in fast-growing cities of Madhya Pradesh."},
 {i:"◆",t:"Quality & Timely Delivery",d:"Focused on quality, transparency, and timely execution."},
 {i:"☺",t:"A Growing Community",d:"Well-planned communities built for better living."}],
news:[
 {tag:"Launch",t:"Sunder Nagar Sirali — launching on 18th October",s:"An address beyond expectations"},
 {tag:"Destination",t:"Omkareshwar: MP’s most underrated destination",s:"Read more"},
 {tag:"Insights",t:"The next real estate opportunity might not be a metro",s:"Read more"}],
time:[{y:"14+",t:"Years of experience",d:"Shaping emerging cities across MP."},{y:"50+",t:"Delivered developments",d:"Residential, commercial & township."},{y:"MP",t:"Emerging cities",d:"Indore, Bhopal, Sirali, Sanawad, Omkareshwar."},{y:"Next",t:"Upcoming launches",d:"Sunder Nagar Sirali on 18 October."}],
testimonials:[],  // client to provide: {n:"Name",c:"City",q:"Quote"}  — section hides while empty
plotData:{},     // real plots: {"sunder-nagar-sirali":[{n:"1",s:1200,t:"available"},…]} t = available|booked|reserved
growth:[]         // add verified data: {y:"2022",v:40}  — chart hides while empty
};
