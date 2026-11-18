/* Fixed content used across the app. */
export const CATS = {
  health:  {label:"Health",          color:"var(--danger)", soft:"var(--danger-soft)", icon:'<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/>'},
  money:   {label:"Centrelink",      color:"var(--sky)",    soft:"var(--sky-soft)",    icon:'<path d="M3 10l9-6 9 6v1H3zm2 2h2v6H5zm4 0h2v6H9zm4 0h2v6h-2zm4 0h2v6h-2zM3 19h18v2H3z"/>'},
  legal:   {label:"Legal help",      color:"var(--ochre)",  soft:"var(--ochre-soft)",  icon:'<path d="M11 3h2v3h6l-3 7a3.5 3.5 0 01-7 0l-.1-.2L6 6h5zm-5.5 5L3 13a3 3 0 006 0zm13 0L16 13a3 3 0 006 0zM8 20h8v2H8zm3-6h2v6h-2z"/>'},
  family:  {label:"Family & housing",color:"var(--gum)",    soft:"var(--gum-soft)",    icon:'<path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z"/>'},
  food:    {label:"Food & fuel",     color:"var(--warn)",   soft:"var(--warn-soft)",   icon:'<path d="M5 3h9v8h1a2 2 0 012 2v4a1 1 0 002 0V8l-2-2 1.4-1.4L21 7.2V17a3 3 0 01-6 0v-4h-1v8H5zm2 2v4h5V5z"/>'},
  jobs:    {label:"Jobs & study",    color:"var(--sky)",    soft:"var(--sky-soft)",    icon:'<path d="M12 3L1 9l11 6 9-4.9V17h2V9zM5 13.2V17l7 4 7-4v-3.8l-7 3.8z"/>'},
};

export const HOTLINES = [
  {num:"000", name:"Police, Fire, Ambulance", desc:"Life-threatening emergency", urgent:true},
  {num:"112", name:"Emergency from a mobile", desc:"Works on any network, even with no coverage from your own provider", urgent:true},
  {num:"13 92 76", name:"13YARN", desc:"24/7 crisis support, run by Aboriginal and Torres Strait Islander people"},
  {num:"13 11 14", name:"Lifeline", desc:"24/7 crisis support"},
  {num:"1800 136 380", name:"Indigenous Call Centre", desc:"Services Australia – Centrelink help"},
];

/* Example road information for long drives (check real conditions before travel). */
export const ROADS = {
  "APY Lands":"Unsealed roads on the Lands – 4WD recommended. Roads can close after rain.",
  "Oodnadatta":"The Oodnadatta Track is unsealed – check road conditions before you go.",
  "Oak Valley":"Unsealed sand track – 4WD only. Carry a satellite phone or EPIRB if you can.",
  "Yalata":"Sealed road along the Eyre Highway.",
  "Coober Pedy":"Sealed road on the Stuart Highway. Long gaps between fuel stops.",
  "Andamooka":"Sealed road from Roxby Downs.",
};

export const BRING = {
  health:["Medicare card (if you have one)","Health care card","Any medicines you take","Something to eat and drink – there may be a wait"],
  money:["Photo ID, or other ID like a birth certificate or Medicare card","Bank account details","Your Centrelink number (CRN) if you have it","Any letters from Centrelink"],
  legal:["Any court papers, police papers or letters","ID","Names and dates written down if you can"],
  family:["ID","Letters about rent, housing or bills","Phone number of your landlord or housing office"],
  jobs:["ID","Resume, if you have one","Tax file number and USI, if you have them"],
  food:["Bags to carry food","No ID needed"],
};

/* Real roadhouses and towns used as fuel stops on long routes. */
export const ROADHOUSES=[["Pimba roadhouse",-31.255,136.803],["Glendambo roadhouse",-30.970,135.750],["Marla roadhouse",-27.302,133.622],["Cadney Park roadhouse",-27.880,134.050],["Kimba",-33.140,136.420],["Wudinna",-33.050,135.460],["Penong",-31.930,133.010],["Nundroo roadhouse",-31.790,132.220],["Nullarbor roadhouse",-31.450,130.900],["Iron Knob",-32.730,137.150],["Tailem Bend",-35.255,139.455],["Keith",-36.100,140.355],["Burra",-33.680,138.935],["Port Wakefield",-34.190,138.145],["Kulgera roadhouse (NT)",-25.840,133.300]];
