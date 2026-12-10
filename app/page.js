'use client'
import {useEffect,useRef,useState} from 'react'
import {animate,inView,motion,useReducedMotion,useScroll} from 'motion/react'
const products=[
 ['chocolate','Chocolate Truffle Cake',799,'Rich, moist chocolate layers with a smooth truffle finish and dark chocolate garnish.'],
 ['fruit','Fresh Fruit Cake',899,'Soft vanilla sponge, fresh cream and a generous crown of seasonal fruit.'],
 ['velvet','Red Velvet Cake',749,'Classic red velvet with a creamy cheese frosting.'],
 ['pistachio','Pistachio Kunafa Cake',1299,'Golden kunafa, pistachio cream and delicate layers of sponge.'],
 ['designer','Blue Blossom Cake',1599,'Blue sugar flowers and hand-finished golden drips.'],
 ['floral','Rose Garden Cake',1499,'A floral celebration finished with soft pink buttercream.'],
 ['tiered','Celebration Tier Cake',2499,'Elegant tiers with delicate flowers for your special occasion.'],
 ['hazelnut','Chocolate Hazelnut Cake',899,'Roasted hazelnuts folded into rich chocolate cream.'],
 ['fudge','Chocolate Fudge Cake',849,'Dark fudge and soft chocolate sponge.']]
const categories={'Birthday Cakes':[0,1,2,3],'Anniversary Cakes':[1,2,5,6],'Designer Cakes':[4,5,6],'Chocolate Cakes':[0,7,8]}
const sizes=['500 g','1 kg','1.5 kg','2 kg']
const money=n=>'₹'+n.toLocaleString('en-IN')
const img=id=>'/images/'+id+'.webp'
const directions='https://www.google.com/maps/search/?api=1&query=Blue+Ribbon+Bakery+Ansari+Road+Daryaganj+New+Delhi'
const phoneLink='tel:+919667860309'
const instagram='https://www.instagram.com/blueribbonbakery7/'
const posts=[['DgsYqrfhaP8','Fish patty','A flaky savoury bake from the bakery counter.'],['DgqHtDWTXOC','Bridal shower','A celebration shared by the bakery.'],['DgpBoeHP7mz','Bombolone','A customer favourite at the Ansari Road bakery.']]
function demoChat(message){
 const recipient=process.env.NEXT_PUBLIC_DEMO_WHATSAPP_NUMBER || ''
 return 'https://wa.me/'+recipient+'?text='+encodeURIComponent('Blue Ribbon Bakery · Demo enquiry\n'+message+'\nPlease confirm availability and price.')
}
const go=route=>{if(decodeURIComponent(location.hash.slice(1))===route)document.getElementById(route.startsWith('cake/')?'Product':route)?.scrollIntoView();else location.hash=encodeURIComponent(route)}
function Icon({name}){const paths={search:<><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></>,heart:<path d="M12 20 3.8 12C-1 6 6 1 12 7c6-6 13-1 8.2 5Z"/>,bag:<><path d="M4 8h16l1 13H3z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></>,menu:<path d="M3 6h18M3 12h18M3 18h18"/>};return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>}
function tomorrow(){
 const date=new Date()
 date.setDate(date.getDate()+1)
 return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')
}
function Step({value,onChange}){return <span className="step"><button aria-label="Decrease quantity" disabled={value<=1} onClick={()=>onChange(value-1)}>−</button>{value}<button aria-label="Increase quantity" onClick={()=>onChange(value+1)}>+</button></span>}
export default function Page(){
 const [selected,selectProduct]=useState(products[0][0]),[category,setCategory]=useState('All cakes'),[modal,M]=useState(''),[menu,U]=useState(false),[cart,C]=useState([]),[fav,F]=useState([]),[ready,B]=useState(false),[size,S]=useState(1),[qty,Q]=useState(1),[note,N]=useState(''),[query,Y]=useState(''),[pickup,P]=useState(false),[order,O]=useState(null),[quote,T]=useState(false),[coupon,K]=useState('')
 const [activeSection,setActiveSection]=useState(''),[minDate,setMinDate]=useState('')
 const [view,setView]=useState(0)
 const dialog=useRef(null)
 const reduceMotion=useReducedMotion()
 const {scrollYProgress}=useScroll()
 useEffect(()=>{
   if(reduceMotion||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
   return inView('.band, .benefits',section=>{
     animate(section,{opacity:[0.78,1],y:[12,0]},{duration:0.35,ease:'easeOut'})
   })
 },[reduceMotion])
 useEffect(()=>{
   const grid=document.querySelector('#Shop .grid')
   if(!grid)return
   const cards=Array.from(grid.children)
   let frame=0,active=null,hovered=null
   function update(){
     frame=0
     let next=grid.querySelector('article:focus-within')||hovered
     if(!next){
       const first=cards[0].getBoundingClientRect()
       const columns=getComputedStyle(grid).gridTemplateColumns.split(' ').length
       const rowHeight=first.height+parseFloat(getComputedStyle(grid).rowGap)
       const progress=(innerHeight*0.55-first.top)/rowHeight
       if(grid.getBoundingClientRect().bottom>0&&first.top<innerHeight){
         const index=Math.max(0,Math.min(cards.length-1,Math.floor(progress*columns)))
         next=cards[index]
       }
     }
     if(next===active)return
     active?.removeAttribute('data-spotlight')
     next?.setAttribute('data-spotlight','')
     active=next
   }
   function schedule(){if(!frame)frame=requestAnimationFrame(update)}
   function pointer(event){
     hovered=event.pointerType==='touch'||event.type==='pointerleave'?null:event.target.closest('article')
     schedule()
   }
   const resize=new ResizeObserver(schedule)
   resize.observe(grid)
   window.addEventListener('scroll',schedule,{passive:true})
   grid.addEventListener('pointermove',pointer)
   grid.addEventListener('pointerleave',pointer)
   grid.addEventListener('focusin',schedule)
   grid.addEventListener('focusout',schedule)
   schedule()
   return ()=>{
     cancelAnimationFrame(frame);resize.disconnect()
     window.removeEventListener('scroll',schedule)
     grid.removeEventListener('pointermove',pointer)
     grid.removeEventListener('pointerleave',pointer)
     grid.removeEventListener('focusin',schedule)
     grid.removeEventListener('focusout',schedule)
     active?.removeAttribute('data-spotlight')
   }
 },[category,query])
 function openCake(id){
   selectProduct(id);setView(0);S(1);Q(1);N('');M('product')
 }
 useEffect(()=>{function sync(){
 let target
 try{target=decodeURIComponent(location.hash.slice(1))}catch{return}
 if(target.startsWith('cake/')){const id=target.slice(5);if(products.some(p=>p[0]===id)){openCake(id);return}target='Shop'}
 if(categories[target]){setCategory(target);target='Shop'}
 setActiveSection(target);M('');U(false)
 if(target)requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView())
 }setMinDate(tomorrow());sync();try{C(JSON.parse(localStorage.cart||'[]'));F(JSON.parse(localStorage.bakeryFav||'[]'))}catch{}B(true);window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[])
 useEffect(()=>{if(ready){localStorage.cart=JSON.stringify(cart);localStorage.bakeryFav=JSON.stringify(fav)}},[ready,cart,fav])
 useEffect(()=>{
   const element=dialog.current
   if(!modal){element.close();return}
   element.showModal()
   if(reduceMotion)return
   const entrance=animate(element,modal==='cart'?{x:[32,0],opacity:[0.8,1]}:{y:[10,0],opacity:[0.8,1]},{duration:0.2,ease:'easeOut'})
   return ()=>entrance.stop()
 },[modal,reduceMotion])
 const total=cart.reduce((s,l)=>s+l.qty*l.price,0),count=cart.reduce((s,l)=>s+l.qty,0)
 const nav=r=>{M('');U(false);go(r)}
 const heart=id=>F(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])
 const product=id=>products.find(p=>p[0]===id)
 const current=product(selected)
 function add(p,variant,quantity,message){const key=JSON.stringify([p[0],variant,message]),price=p[2]*(variant+1)/2;C(old=>old.some(l=>l.key===key)?old.map(l=>l.key===key?{...l,qty:l.qty+quantity}:l):[...old,{key,id:p[0],size:variant,price:Math.round(price),qty:quantity,note:message}]);M('cart')}
 function cards(items){return <div className="grid">{items.map(p=><motion.article key={p[0]} whileHover={reduceMotion?undefined:{y:-4}} transition={{duration:0.18}}><div className="photo"><a href={'#cake/'+p[0]} onClick={e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();openCake(p[0])}}}><img loading="lazy" alt={p[1]} src={img(p[0])}/></a><button className={'heart '+(fav.includes(p[0])?'liked':'')} aria-label={'Favourite '+p[1]} aria-pressed={fav.includes(p[0])} onClick={()=>heart(p[0])}>♥</button><button className="quick" onClick={()=>openCake(p[0])}>Quick View</button></div><a href={'#cake/'+p[0]} onClick={e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();openCake(p[0])}}}>{p[1]}</a><small>{money(p[2])}</small></motion.article>)}</div>}
 const lines=<>{cart.map(l=><div className="line" key={l.key}><img alt="" src={img(l.id)}/><div><b>{product(l.id)?.[1]}</b><small>{sizes[l.size]} {l.note}</small><Step value={l.qty} onChange={qty=>C(cart.map(x=>x.key===l.key?{...x,qty}:x))}/></div><b>{money(l.price*l.qty)}</b><button aria-label="Remove item" onClick={()=>C(cart.filter(x=>x.key!==l.key))}>×</button></div>)}{!count&&<p>Your cart is empty.</p>}</>
 const wa='https://wa.me/919559917856?text='
 return <><header>{!reduceMotion&&<motion.div aria-hidden="true" className="scroll-progress" style={{scaleX:scrollYProgress}}/>}<a className="brand" href="#Home"><img src={img('bow')} alt=""/><span>Blue Ribbon<br/>Bakery</span></a><nav className={menu?'open':''}>{['Home','Shop','Cakes','About','Contact'].map(x=><a key={x} href={'#'+x} onClick={()=>U(false)}>{x}</a>)}</nav><aside>{[['search','Search'],['heart','Favourites'],['bag','Cart'],['menu','Menu']].map(([icon,label])=><button key={icon} className={icon} aria-label={label} onClick={()=>icon==='menu'?U(!menu):icon==='bag'?M('cart'):nav(label)}><Icon name={icon}/>{icon==='bag'&&count>0&&<sup>{count}</sup>}</button>)}</aside></header>
 <section id="Home" className="hero"><div><label>DARYAGANJ · OLD DELHI</label><h1>Good things<br/>come layered.</h1><p>Artisanal cakes, pastries and more — freshly<br/> baked for life’s special moments.</p><a className="btn" href="#Shop">Shop Cakes →</a> <a className="btn light" href="#Custom">Custom Cake</a></div></section><div className="benefits">{[['♧','Fresh Bakes','Made in small batches'],['♔','Custom Cakes','For every celebration'],['☏','Pickup & WhatsApp Order','Quick and simple'],['⌖','Daryaganj, Old Delhi','Local craft, timeless taste']].map(([i,t,s])=><div key={t}><em>{i}</em><span>{t}<small>{s}</small></span></div>)}</div><main><section className="band"><div className="row"><h2>Our Favourites</h2><a href="#Shop" onClick={()=>{setCategory('All cakes');Y('')}}>View All →</a></div>{cards(products.slice(0,4))}</section>
 <section id="Cakes" className="band"><h2>Cakes</h2><div className="grid collections">{Object.keys(categories).map((name,i)=><a key={name} href="#Shop" onClick={()=>{setCategory(name);Y('')}}><img loading="lazy" src={img(['pistachio','fruit','designer','chocolate'][i])} alt=""/>{name}</a>)}</div></section>
 <section id="Shop" className="band"><div className="row"><h2>Shop</h2><select aria-label="Cake collection" value={category} onChange={e=>setCategory(e.target.value)}>{['All cakes',...Object.keys(categories)].map(c=><option key={c}>{c}</option>)}</select><label id="Search">Search cakes<input type="search" value={query} onChange={e=>Y(e.target.value)} placeholder="Search by cake name"/></label></div><div className="shop-layout"><div className="shop-categories">{['All cakes',...Object.keys(categories)].map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c} ({categories[c]?.length||products.length})</button>)}</div><div>{(()=>{const items=(categories[category]?categories[category].map(i=>products[i]):products).filter(p=>p[1].toLowerCase().includes(query.trim().toLowerCase()));return items.length?cards(items):<p>No matching cakes.</p>})()}</div></div></section>

 <section id="About" className="bakery-panel band" aria-labelledby="about-title">
   <div className="panel-copy">
     <p className="origin">Daryaganj · Est. 1989</p>
     <h2 id="about-title">About Blue Ribbon Bakery</h2>
     <p>Blue Ribbon Bakers and Confectioners began in Old Delhi in 1989. At the Ansari Road bakery, there’s room for both a custom celebration cake and a flaky fish patty picked up on the way home.</p>
     <p>Explore the cakes for your next occasion, or take a look at the pastries and desserts the bakery shares from its counter.</p>
     <div className="panel-links"><a href="#Shop">Explore our cakes →</a><a href="#Instagram">From the bakery ↓</a></div>
   </div>
   <img loading="lazy" src={img('about')} alt="Inside Blue Ribbon Bakery at the display counter"/>
 </section>
 <section id="Instagram" className="band"><div className="row"><h2>From the Bakery</h2><a href={instagram}>@blueribbonbakery7 ↗</a></div><div className="posts">{posts.map(([id,title,description])=><article key={id}><a href={'https://www.instagram.com/p/'+id+'/'}><img loading="lazy" src={img(id)} alt={title+' Instagram post'}/><h3>{title}</h3></a><p>{description}</p></article>)}</div></section>
 <section id="Custom" className="band" aria-labelledby="custom-title">
   <div className="cake-builder">
     <img className="builder-photo" loading="lazy" src={img('custom')} alt="Ivory celebration cake with blue and cream sugar flowers"/>
     <form className="builder-form" onChange={()=>T(false)} onSubmit={e=>{
       e.preventDefault()
       const form=e.currentTarget,data=new FormData(form),earliest=tomorrow()
       if(data.get('Date Required')<earliest){
         setMinDate(earliest);form.elements.namedItem('Date Required').min=earliest;form.reportValidity();return
       }
       const enquiry=Object.fromEntries(['Occasion','Date Required','Size','Flavour','Finish'].map(field=>[field,data.get(field)]))
       T(enquiry)
     }}>
       <div className="builder-intro"><h2 id="custom-title">Build your custom cake</h2><p>Choose a date, size and finish to prepare your enquiry.</p></div>
       <div className="builder-fields">
         {[['Occasion',['Birthday','Anniversary','Wedding']],['Date Required'],['Size',sizes],['Flavour',['Chocolate','Vanilla','Red Velvet']],['Finish',['Fondant','Buttercream']]].map(([label,options])=><label key={label}>{label}{options?
           <select name={label}>{options.map(option=><option key={option}>{option}</option>)}</select>:
           <input name={label} required type="date" min={minDate}/>}</label>)}
       </div>
       <div className="builder-actions"><button className="btn">Preview cake enquiry →</button></div>
       {quote&&<div className="builder-summary" role="status"><h3>Your cake enquiry</h3><dl>{Object.entries(quote).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
         <p>Try the demo in a test chat. You can attach a design photo in WhatsApp before sending.</p>
         <a className="btn" href={demoChat(Object.entries(quote).map(([label,value])=>label+': '+value).join('\n'))}>Open enquiry in WhatsApp →</a>
       </div>}
     </form>
   </div>
 </section>
 <section id="Favourites" hidden={!fav.length&&activeSection!=='Favourites'} className="band"><h2>Saved Favourites</h2>{fav.length?cards(products.filter(p=>fav.includes(p[0]))):<p>Tap the heart on a cake to save it here.</p>}</section>
 <section id="Cart" hidden={!count&&activeSection!=='Cart'} className="band narrow"><h2>Your Cart</h2>{lines}{count>0&&<><form onSubmit={e=>{e.preventDefault();K('This coupon is unavailable.')}}><label>Coupon code<input required/></label><button>Apply</button>{coupon}</form><h2>Total　{money(total)}</h2><p>Demo checkout prepares an enquiry. No order is placed or payment taken.</p><button className="btn" onClick={()=>nav('Checkout')}>Try demo checkout →</button></>}</section>
 <section id="Checkout" hidden={!count||activeSection!=='Checkout'} className="band narrow">
   <form onSubmit={e=>{
     e.preventDefault()
     const fulfilment=pickup?'Store pickup · Daryaganj, Old Delhi':'Home delivery'
     const details=cart.map(item=>sizes[item.size]+' '+product(item.id)[1]+' × '+item.qty+' · '+money(item.price*item.qty)+(item.note?' · Cake message: '+item.note:''))
     O({total,items:[...cart],fulfilment,chat:demoChat([...details,'Estimated total: '+money(total),fulfilment].join('\n'))})
     nav('OrderPreview')
   }}>
     <h1>Demo checkout</h1><p>Preview your request and open it in WhatsApp. The bakery must confirm availability before you have an order.</p>
     <fieldset aria-label="Delivery method">{['Home delivery','Store pickup (Daryaganj, Old Delhi)'].map((name,i)=><label key={name}><input type="radio" name="delivery" checked={pickup===Boolean(i)} onChange={()=>P(Boolean(i))}/>{name}</label>)}</fieldset>
     <button className="btn">Preview order request · {money(total)}</button>
   </form>
 </section>
 {order&&activeSection==='OrderPreview'&&<section id="OrderPreview" className="narrow">
   <h1>Your demo order request</h1><p>{order.fulfilment}</p>
   {order.items.map(item=><div className="line" key={item.key}><img src={img(item.id)} alt=""/><div><b>{product(item.id)[1]}</b><small>{sizes[item.size]} × {item.qty}</small>{item.note&&<p>Cake message · {item.note}</p>}</div><b>{money(item.price*item.qty)}</b></div>)}
   <h2>Estimated total　{money(order.total)}</h2><p>Open the draft in a test chat to see what the bakery would receive.</p>
   <a className="btn" href={order.chat}>Open request in WhatsApp →</a> <a href="#Cart">Edit cart</a>
 </section>}
 <section id="Contact" className="bakery-panel band" aria-labelledby="contact-title">
   <div className="panel-copy">
     <h2 id="contact-title">Contact Us</h2>
     <p>Planning a celebration? Call the Ansari Road bakery to ask about cake sizes, flavours, or pickup for your date.</p>
     <address>Ansari Road, Daryaganj<br/>New Delhi, Delhi 110002</address>
     <div className="contact-actions"><a className="btn" href={phoneLink}>Call +91 96678 60309</a><a className="btn light" href={directions}>Get directions ↗</a></div>
     <a className="social-link" href={instagram}>Instagram · @blueribbonbakery7 ↗</a>
   </div>
   <img loading="lazy" src={img('contact')} alt="Entrance to Blue Ribbon Bakery"/>
 </section>
</main>
 <footer className="bakery-footer">
   <div><a className="footer-brand" href="#Home">Blue Ribbon Bakery</a><p><i>The Art of Celebration</i></p></div>
   <div><h2>Visit the bakery</h2><address>Ansari Road, Daryaganj<br/>New Delhi, Delhi 110002</address><a href={directions}>Directions on Google Maps ↗</a></div>
   <div><h2>Get in touch</h2><a href={phoneLink}>+91 96678 60309</a><a href={instagram}>Instagram · @blueribbonbakery7</a></div>
   <div><h2>Explore</h2><a href="#Shop">Shop cakes</a><a href="#Custom">Custom cakes</a><a href="#About">Our story</a></div>
 </footer>
 <dialog ref={dialog} aria-label={modal==='cart'?'Your cart':current[1]} className={modal==='cart'?'drawer':'product-dialog'} onCancel={()=>M('')} onClick={e=>{if(e.target===dialog.current)M('')}}><div><button className="close" aria-label="Close" onClick={()=>M('')}>×</button>{modal==='cart'?<><h2>Your Cart ({count})</h2>{lines}<h3>Subtotal　{money(total)}</h3><button className="btn" onClick={()=>nav('Cart')}>View Cart →</button></>:modal==='product'&&<section id="Product" className="product-sheet"><div className="detail"><div className="gallery"><div className="gallery-tabs">{['Whole cake','Overhead view','Frosting detail'].map((label,i)=><button key={label} aria-label={label} aria-pressed={view===i} onClick={()=>setView(i)}><img className={i===2?'crop crop-2':'crop'} src={img(current[0]+(i===1?'-overhead':''))} alt=""/></button>)}</div><div className="gallery-main"><img className={view===2?'crop crop-2':'crop'} src={img(current[0]+(view===1?'-overhead':''))} alt={current[1]+' · '+['whole cake','overhead view','frosting detail'][view]}/></div></div><section><div className="row"><h1>{current[1]}</h1><button aria-label="Save selected cake" aria-pressed={fav.includes(selected)} onClick={()=>heart(selected)}>{fav.includes(selected)?'♥':'♡'}</button></div><h2>{money(Math.round(current[2]*(size+1)/2))}</h2><p>{current[3]}</p><h3>Size</h3>{sizes.map((s,i)=><button key={s} className={size===i?'btn':'light btn'} onClick={()=>S(i)}>{s}</button>)}<h3>Quantity</h3><Step value={qty} onChange={Q}/><label>Personal Note (Optional)<textarea maxLength={60} value={note} onChange={e=>N(e.target.value)} placeholder="Add a message on the cake"/><small className="counter">{note.length} / 60</small></label><button className="btn" onClick={()=>add(current,size,qty,note)}>Add to Cart</button> <a className="btn light" href={wa+encodeURIComponent(current[1]+' · '+sizes[size]+' × '+qty+' '+note)}>Order on WhatsApp</a></section></div></section>}</div></dialog></>}
