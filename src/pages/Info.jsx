function Info() {
  return (
    <div className="container home-page">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8 mt-5">
          {/* TITOLO PRINCIPALE */}
          <h1 className="mb-4">Guida alla Previsione Meteo</h1>
          <p className="mb-4" style={{ opacity: 0.8 }}>
            Una breve spiegazione di come leggere i dati meteo e cosa
            significano le principali icone che trovi nelle previsioni.
          </p>

          {/* SEZIONE 1: PREVISIONE METEO */}
          <div className="info-card p-4 mb-4">
            <h3 className="mb-3">🌡️ Come interpretare una previsione meteo</h3>

            <ul className="info-list">
              <li>
                <strong>Temperatura percepita:</strong> non è quella reale, ma
                quella che il corpo umano sente in base a vento, umidità e sole.
              </li>

              <li>
                <strong>Pressione atmosferica:</strong> valori alti indicano bel
                tempo, valori bassi indicano instabilità e possibilità di
                pioggia.
              </li>

              <li>
                <strong>Vento:</strong> può far diminuire la percezione del
                caldo o aumentare la sensazione di freddo. Venti forti indicano
                cambiamenti meteo rapidi.
              </li>

              <li>
                <strong>Perché OpenWeather usa intervalli di 3h?</strong>
                Perché le condizioni atmosferiche possono cambiare velocemente.
                La previsione a 5 giorni è composta da <em>40 valori</em> (8 al
                giorno).
              </li>
            </ul>
          </div>

          {/* SEZIONE 2: ICONOGRAFIA METEO */}
          <div className="info-card p-4 mb-5">
            <h3 className="mb-3">🔍 Glossario delle icone meteo</h3>

            <div className="row">
              <div className="col-6 col-md-4 mb-3">
                <div className="icon-item">
                  ☀️ <strong>Clear</strong>
                </div>
                <div className="icon-desc">Cielo sereno, sole pieno.</div>
              </div>

              <div className="col-6 col-md-4 mb-3">
                <div className="icon-item">
                  🌤️ <strong>Few Clouds</strong>
                </div>
                <div className="icon-desc">Leggermente nuvoloso.</div>
              </div>

              <div className="col-6 col-md-4 mb-3">
                <div className="icon-item">
                  ☁️ <strong>Clouds</strong>
                </div>
                <div className="icon-desc">Nuvoloso o coperto.</div>
              </div>

              <div className="col-6 col-md-4 mb-3">
                <div className="icon-item">
                  🌦️ <strong>Rain</strong>
                </div>
                <div className="icon-desc">Pioggia debole o moderata.</div>
              </div>

              <div className="col-6 col-md-4 mb-3">
                <div className="icon-item">
                  ⛈️ <strong>Thunderstorm</strong>
                </div>
                <div className="icon-desc">Temporali e fulmini.</div>
              </div>

              <div className="col-6 col-md-4 mb-3">
                <div className="icon-item">
                  🌫️ <strong>Mist / Fog</strong>
                </div>
                <div className="icon-desc">Nebbia o foschia.</div>
              </div>

              <div className="col-6 col-md-4 mb-3">
                <div className="icon-item">
                  ❄️ <strong>Snow</strong>
                </div>
                <div className="icon-desc">Neve, neve mista o ghiaccio.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Info
