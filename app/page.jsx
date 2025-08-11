'use client';
import { useEffect, useState } from 'react';

const Config = {
  maxFavorites: 10,
  limits: { lightningUnsafe:10, lightningCaution:20, swellFt:4, windMph:15 },
  weights: { swell:.45, tide:.25, windSpeed:.12, windDir:.05, rain:.05, airTemp:.05, access:.03 }
};

function Star({filled}){ return <span className={'star ' + (filled?'filled':'')}>★</span>; }

function SpotCard({s, speciesOn, favIds, toggleFav}){
  const badge = s.status==='good' ? 'good' : s.status==='caution' ? 'caution' : 'bad';
  const isFav = favIds.includes(s.id);
  return (
    <div className="card" data-id={s.id}>
      <div className="row">
        <h3>{s.name}</h3>
        <div className="muted">{s.distMi ? `${s.distMi} mi` : ''}</div>
        <div className={'badge ' + badge} title={s.reason||''}>{s.status==='good'?'Safe':s.status==='caution'?'Caution':'Unsafe'}</div>
        <div className="right"></div>
        <div onClick={()=>toggleFav(s.id)}><Star filled={isFav} /></div>
      </div>
      <div className="kv">
        <div>Tide window</div><div>{s.tideWindow || '—'}</div>
        <div>Swell</div><div>{s.swellFt} ft • {s.swellPeriod || 9}s</div>
        <div>Wind</div><div>{s.windMph} mph {s.windDir || ''}</div>
        <div>Lightning</div><div>{s.lightningMiles} miles away</div>
      </div>
      {speciesOn && <div className="muted">Also biting: Sharks • {(s.also||[]).join(' • ')}</div>}
      <div className="why">{s.why || 'Within limits and fits tide window.'}</div>
    </div>
  );
}

export default function Home(){
  const [view, setView] = useState('home');
  const [swellLimit, setSwellLimit] = useState(4);
  const [windLimit, setWindLimit] = useState(15);
  const [speciesOn, setSpeciesOn] = useState(true);
  const [favIds, setFavIds] = useState([]);
  const [nearMe, setNearMe] = useState([]);
  const [forecast, setForecast] = useState([]);
  const [planner, setPlanner] = useState([]);
  const [city, setCity] = useState('');

  useEffect(()=>{
    const saved = JSON.parse(localStorage.getItem('favorites')||'[]');
    setFavIds(saved);
    loadNearMe();
  },[]);

  useEffect(()=>{
    // Update Config limits
    Config.limits.swellFt = Number(swellLimit);
    Config.limits.windMph = Number(windLimit);
  },[swellLimit, windLimit]);

  const toggleFav = id => {
    const next = favIds.includes(id) ? favIds.filter(x=>x!==id)
      : favIds.length>=Config.maxFavorites ? favIds : [...favIds, id];
    setFavIds(next);
    localStorage.setItem('favorites', JSON.stringify(next));
  };

  async function loadNearMe(){
    const res = await fetch('/api/nearme');
    const data = await res.json();
    setNearMe(data);
  }
  async function loadForecast(dt){
    const res = await fetch('/api/forecast?dt=' + encodeURIComponent(dt || new Date().toISOString()));
    const data = await res.json();
    setForecast(data);
  }
  async function loadPlanner(){
    const res = await fetch('/api/planner?q=' + encodeURIComponent(city || 'Myrtle Beach, SC'));
    const data = await res.json();
    setPlanner(data);
  }

  return (
    <>
      <header className="app">
        <h1>Shark Fishing Assistant</h1>
        <div className="pill">Mode: {view==='home'?'Near Me • Now': view==='forecast'?'Near Me • Forecast': view==='planner'?'Trip Planner':'Settings'}</div>
      </header>

      <main className="container">
        <nav className="tabs">
          <button className={'tab ' + (view==='home'?'active':'')} onClick={()=>{setView('home'); loadNearMe();}}>Near Me</button>
          <button className={'tab ' + (view==='forecast'?'active':'')} onClick={()=>{setView('forecast'); loadForecast();}}>Forecast</button>
          <button className={'tab ' + (view==='planner'?'active':'')} onClick={()=>{setView('planner');}}>Trip Planner</button>
          <button className={'tab ' + (view==='favorites'?'active':'')} onClick={()=>{setView('favorites');}}>Favorites</button>
          <button className={'tab ' + (view==='settings'?'active':'')} onClick={()=>{setView('settings');}}>Settings</button>
        </nav>

        {view==='home' && (
          <section id="homeView">
            <div className="topbar">
              <div className="pillfilter">Safety: Green only</div>
              <div className="pillfilter">Swell ≤ <span>{swellLimit}</span> ft</div>
              <div className="pillfilter">Wind ≤ <span>{windLimit}</span> mph</div>
              <button className="btn small" onClick={loadNearMe}>Refresh</button>
            </div>
            <div className="section-title">Top spots near you</div>
            <div className="list">
              {nearMe.map(s=>(<SpotCard key={s.id} s={s} speciesOn={speciesOn} favIds={favIds} toggleFav={toggleFav} />))}
            </div>
          </section>
        )}

        {view==='forecast' && (
          <section id="forecastView">
            <div className="card">
              <div className="row">
                <label>Date and time</label>
                <input type="datetime-local" onChange={(e)=>loadForecast(e.target.value)} />
                <button className="btn small" onClick={()=>loadForecast()}>Show</button>
              </div>
              <div className="muted">7 day lookahead based on the same rules.</div>
            </div>
            <div className="section-title">Best spots for selected time</div>
            <div className="list">
              {forecast.map(s=>(<SpotCard key={s.id} s={s} speciesOn={speciesOn} favIds={favIds} toggleFav={toggleFav} />))}
            </div>
          </section>
        )}

        {view==='planner' && (
          <section id="plannerView">
            <div className="card">
              <div className="row">
                <label>Enter city or beach</label>
                <input placeholder="Myrtle Beach, SC" value={city} onChange={(e)=>setCity(e.target.value)} />
                <button className="btn small" onClick={loadPlanner}>Find</button>
              </div>
              <div className="muted">Returns access points around your query.</div>
            </div>
            <div className="section-title">Top spots</div>
            <div className="list">
              {planner.map(s=>(<SpotCard key={s.id} s={s} speciesOn={speciesOn} favIds={favIds} toggleFav={toggleFav} />))}
            </div>
          </section>
        )}

        {view==='favorites' && (
          <section id="favoritesView">
            <div className="section-title">Your favorites</div>
            <div className="list">
              {favIds.length===0 && <div className="card muted">No favorites yet. Tap the star on any spot to add it.</div>}
              {favIds.map(id=>(<div key={id} className="card"><div className="row"><h3>{id}</h3><div className="right"></div><span className="star filled">★</span></div><div className="why">24 hour alerts will notify you when this turns Green.</div></div>))}
            </div>
          </section>
        )}

        {view==='settings' && (
          <section id="settingsView">
            <div className="card">
              <div className="row">
                <label>Swell limit (ft)</label>
                <input type="number" min="1" max="12" step="0.5" value={swellLimit} onChange={(e)=>setSwellLimit(e.target.value)} />
              </div>
              <div className="row">
                <label>Wind limit (mph)</label>
                <input type="number" min="5" max="40" step="1" value={windLimit} onChange={(e)=>setWindLimit(e.target.value)} />
              </div>
              <div className="row">
                <label>Species notes</label>
                <select value={speciesOn?'on':'off'} onChange={(e)=>setSpeciesOn(e.target.value==='on')}>
                  <option value="on">Show</option>
                  <option value="off">Hide</option>
                </select>
              </div>
              <div className="muted">Alerts and iCloud sync added in native build.</div>
            </div>
          </section>
        )}
      </main>

      <footer className="nav-bottom">
        <button className="btn secondary" onClick={()=>{setView('home'); loadNearMe();}}>Near Me</button>
        <button className="btn secondary" onClick={()=>{setView('forecast'); loadForecast();}}>Forecast</button>
        <button className="btn secondary" onClick={()=>setView('planner')}>Trip Planner</button>
        <button className="btn secondary" onClick={()=>setView('favorites')}>Favorites</button>
        <button className="btn" onClick={()=>setView('settings')}>Settings</button>
      </footer>
    </>
  );
}
