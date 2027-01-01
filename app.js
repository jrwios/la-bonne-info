'use strict';
// Aucune actualité, aucun prix, aucun événement n'est codé en dur ici.
// L'interface ne publie que les données sourcées de data/*.json et les données locales en direct (live.js).
const $ = id => document.getElementById(id);

// ---------- Langues ----------
// Pour ajouter une langue : l'ajouter ici, dans chaque entrée de D (même ordre), et dans LANGS de scripts/build-edition.mjs.
const LANGS = {fr:['Français','fr-FR'], en:['English','en-GB'], es:['Español','es-ES'],de:['Deutsch','de-DE'],it:['Italiano','it-IT'],ar:['العربية','ar'],zh:['简体中文','zh-CN']};
const ORDER = ['fr','en','es','de','it','ar','zh'];
const D = {
 topline:['L’information, sans l’agitation','News, without the noise','La información, sin agitación'],
 kicker:['Quotidien non partisan','Non-partisan daily','Diario no partidista'],
 tagline:['Apprendre pour comprendre','Learn to understand','Aprender para comprender'],
 nav_une:['La Une','Front page','Portada'], nav_journal:['Actu','News','Noticias'], nav_culture:['Culture','Culture','Cultura'], nav_reperes:['Repères','Guides','Datos'], nav_archives:['Archives','Archive','Archivo'],
 menu:['Rubriques du quotidien','Sections','Secciones'],
 edition_of:['Édition du {d}','Edition of {d}','Edición del {d}'],
 no_edition:['Pas d’édition','No edition','Sin edición'],
 no_edition_b:['<strong>Aucune édition vérifiée n’est disponible.</strong> Aucun article fictif ne sera affiché.','<strong>No verified edition is available.</strong> No fictional article will be shown.','<strong>No hay ninguna edición verificada.</strong> No se mostrará ningún artículo ficticio.'],
 archived:['<strong>Attention : édition archivée.</strong> Dernière date publiée : {d}. Il ne s’agit pas des informations du jour.','<strong>Warning: archived edition.</strong> Last published date: {d}. This is not today’s news.','<strong>Atención: edición archivada.</strong> Última fecha publicada: {d}. No son las noticias de hoy.'],
 offline:['<strong>Consultation hors ligne.</strong> Données enregistrées du {d}. Les données peuvent être anciennes.','<strong>Offline.</strong> Data saved on {d}. Data may be out of date.','<strong>Sin conexión.</strong> Datos guardados del {d}. Los datos pueden estar desactualizados.'],
 banner_ok:['<strong>Dernière analyse : {t}.</strong> {n} sujets croisant {m} articles de médias variés. Synthèses rédigées automatiquement : vérifiez auprès des sources.','<strong>Last analysis: {t}.</strong> {n} topics cross-checking {m} articles from varied outlets. Automatically written summaries: check the sources.','<strong>Último análisis: {t}.</strong> {n} temas que cruzan {m} artículos de medios variados. Resúmenes redactados automáticamente: compruebe las fuentes.'],
 banner_raw:['<strong>Synthèses indisponibles pour le moment.</strong> Seuls les titres publiés par les médias sont affichés.','<strong>Summaries currently unavailable.</strong> Only headlines published by the outlets are shown.','<strong>Resúmenes no disponibles por ahora.</strong> Solo se muestran los titulares publicados por los medios.'],
 hero_eyebrow:['À la une · synthèse croisée','Top story · cross-checked summary','Portada · resumen contrastado'],
 hero_none_h:['Pas encore d’analyse disponible.','No analysis available yet.','Aún no hay análisis disponible.'],
 hero_none_p:['Les synthèses sont publiées trois fois par jour. Nous ne remplaçons pas l’information par une simulation.','Summaries are published three times a day. We never replace news with a simulation.','Los resúmenes se publican tres veces al día. No sustituimos la información por una simulación.'],
 hero_more:['Lire l’analyse complète','Read the full analysis','Leer el análisis completo'],
 sources_lbl:['Sources : {s}','Sources: {s}','Fuentes: {s}'],
 raw_hero:['À la une · titre publié par une rédaction','Top story · headline published by a newsroom','Portada · titular publicado por una redacción'],
 read_source:['Lire à la source','Read at the source','Leer en la fuente'],
 s_context:['Contexte','Context','Contexto'], s_summary:['Le fait','The fact','El hecho'], s_stakes:['L’enjeu principal','The main issue','La cuestión principal'], s_sources:['Sources','Sources','Fuentes'],
 s_single:['Sujet traité par une seule source : à recouper.','Covered by a single source only: cross-check it.','Tema tratado por una sola fuente: conviene contrastarlo.'],
 s_image:['Image : {s}','Image: {s}','Imagen: {s}'],
 s_ai:['Synthèse rédigée automatiquement à partir des titres et résumés publiés par les médias cités. Elle ne remplace pas la lecture des articles.','Summary written automatically from the headlines and abstracts published by the outlets cited. It does not replace reading the articles.','Resumen redactado automáticamente a partir de los titulares y extractos publicados por los medios citados. No sustituye la lectura de los artículos.'],
 s_notrans:['Traduction indisponible : texte en français.','Translation unavailable: text in French.','Traducción no disponible: texto en francés.'],
 save:['Enregistrer ce sujet','Save this topic','Guardar este tema'], unsave:['Retirer des favoris','Remove from favorites','Quitar de favoritos'],
 raw_from:['Titre provenant du média indiqué','Headline from the outlet shown','Titular del medio indicado'], raw_orig:['Consulter l’article original','Read the original article','Consultar el artículo original'],
 in_edition:['Dans l’édition','In this edition','En esta edición'], full_journal:['Le journal complet ›','Full news ›','Todas las noticias ›'],
 france:['France','France','Francia'], world:['International','World','Internacional'],
 none_topic:['Aucun sujet disponible.','No topic available.','Ningún tema disponible.'],
 practical:['Le quotidien pratique','Daily essentials','Lo cotidiano'], weather:['La météo','Weather','El tiempo'], fuel:['Prix à la pompe','Fuel prices','Precios de combustible'],
 culture_view:['Culture et regard','Culture and perspective','Cultura y mirada'], explore:['Explorer les découvertes','Explore discoveries','Explorar descubrimientos'],
 culture_n:['Expositions locales vérifiées : {n}.','Verified local exhibitions: {n}.','Exposiciones locales verificadas: {n}.'],
 journal_h:['Le journal','The news','Las noticias'], journal_k:['Actualité, synthèse croisée','News, cross-checked','Actualidad, contrastada'],
 journal_intro:['Chaque sujet croise plusieurs médias de sensibilités et de pays différents, sans en privilégier un. Vous trouverez le contexte, la synthèse, les enjeux, puis les sources.','Each topic cross-checks several outlets of different leanings and countries, favouring none. You will find the context, the summary, the stakes, then the sources.','Cada tema contrasta varios medios de distintas sensibilidades y países, sin privilegiar ninguno. Encontrará el contexto, la síntesis, lo que está en juego y las fuentes.'],
 raw_intro:['Titres attribués à leurs rédactions, sans vérification indépendante de leur contenu.','Headlines attributed to their newsrooms, without independent verification of their content.','Titulares atribuidos a sus redacciones, sin verificación independiente de su contenido.'],
 n_topics:['{n} sujets','{n} topics','{n} temas'],
 empty_news:['Aucun sujet récent vérifiable','No recent verifiable topic','Ningún tema reciente verificable'], empty_news_d:['Les flux ne sont pas disponibles ou leurs articles sont trop anciens.','Feeds are unavailable or their articles are too old.','Los flujos no están disponibles o sus artículos son demasiado antiguos.'],
 around:['Autour de {n}','Around {n}','Cerca de {n}'], m_gps:['votre position','your location','su ubicación'], m_manual:['ville choisie','chosen city','ciudad elegida'], m_default:['lieu par défaut','default place','lugar por defecto'],
 geo_btn:['Me géolocaliser','Locate me','Localizarme'], searching:['Recherche…','Searching…','Buscando…'], city_ph:['Ou chercher une ville…','Or search for a city…','O busque una ciudad…'], city_btn:['Chercher','Search','Buscar'], city_lbl:['Chercher une ville','Search for a city','Buscar una ciudad'],
 privacy:['La ville choisie reste sur cet appareil. La recherche de commune utilise des coordonnées arrondies ou le nom saisi auprès des services de géolocalisation.','Your selected city is saved on this device. City lookup uses rounded coordinates or the entered name with geolocation services.','La ciudad elegida queda en este dispositivo. La búsqueda usa coordenadas redondeadas o el nombre introducido con servicios de geolocalización.'],
 allow:['Autorisez la localisation dans votre navigateur…','Allow location access in your browser…','Autorice la ubicación en su navegador…'],
 denied:['Localisation refusée. Vous pouvez chercher une ville à la place.','Location denied. You can search for a city instead.','Ubicación denegada. Puede buscar una ciudad.'],
 notfound:['Position introuvable. Cherchez une ville à la place.','Position not found. Search for a city instead.','Posición no encontrada. Busque una ciudad.'],
 nocity:['Aucune ville trouvée.','No city found.','No se encontró ninguna ciudad.'], searchko:['Recherche indisponible pour le moment.','Search currently unavailable.','Búsqueda no disponible por ahora.'],
 w_na:['Météo non disponible','Weather unavailable','Tiempo no disponible'], w_na_d:['Prévisions pour {p} en attente de la source Open-Meteo.','Forecast for {p} awaiting the Open-Meteo source.','Previsión para {p} pendiente de la fuente Open-Meteo.'],
 w_rain:['Risque maximal de pluie : {p} %.','Maximum chance of rain: {p}%.','Probabilidad máxima de lluvia: {p} %.'], w_wind:['Vent maximal : {v} km/h ; rafales : {g} km/h.','Maximum wind: {v} km/h; gusts: {g} km/h.','Viento máximo: {v} km/h; rachas: {g} km/h.'],
 w_sun:['Lever du soleil : {a} · coucher : {b}.','Sunrise: {a} · sunset: {b}.','Salida del sol: {a} · puesta: {b}.'], w_for:['Prévision pour le {d}','Forecast for {d}','Previsión para el {d}'], consulted:['consultée le {t}','retrieved {t}','consultada el {t}'], na:['non disponible','not available','no disponible'],
 w0:['Ciel dégagé','Clear sky','Cielo despejado'], w3:['Nuages variables','Partly cloudy','Nubosidad variable'], w48:['Brouillard','Fog','Niebla'], w57:['Bruine','Drizzle','Llovizna'], w67:['Pluie','Rain','Lluvia'], w77:['Neige','Snow','Nieve'], w82:['Averses','Showers','Chubascos'], w95:['Orages','Thunderstorms','Tormentas'], wx:['Conditions variables','Variable conditions','Condiciones variables'],
 f_na:['Carburants non disponibles','Fuel prices unavailable','Precios de combustible no disponibles'], f_foreign:['Les prix officiels ne sont publiés que pour la France.','Official prices are only published for France.','Los precios oficiales solo se publican para Francia.'],
 f_none:['Aucun relevé récent dans un rayon de {r} km autour de {p}.','No recent price within {r} km of {p}.','Ningún precio reciente en un radio de {r} km alrededor de {p}.'], f_down:['Le service des prix officiels ne répond pas pour le moment.','The official price service is not responding right now.','El servicio de precios oficiales no responde por ahora.'],
 f_scope:['Stations à {r} km maximum de {p}. Prix déclarés, datés de 14 jours au plus ; ils peuvent différer du prix à la pompe.','Stations within {r} km of {p}. Declared prices, at most 14 days old; they may differ from the pump price.','Estaciones a un máximo de {r} km de {p}. Precios declarados, de 14 días como máximo; pueden diferir del precio en surtidor.'],
 th_fuel:['Carburant','Fuel','Combustible'], th_station:['Commune / station','Town / station','Municipio / estación'], th_price:['Prix','Price','Precio'], th_date:['Relevé','Reading','Registro'],
 f_note:['{n} stations avec relevé récent · source : {s} · collecte : {t}. {x}','{n} stations with a recent reading · source: {s} · collected: {t}. {x}','{n} estaciones con registro reciente · fuente: {s} · recogida: {t}. {x}'],
 f_best:['Le plus bas relevé par type de carburant dans le périmètre indiqué.','Lowest reading per fuel type in the area shown.','El precio más bajo por tipo de combustible en la zona indicada.'], f_top:['Sélection des trois prix les plus bas pour chaque carburant, dans le périmètre indiqué.','The three lowest prices for each fuel in the area shown.','Los tres precios más bajos de cada combustible en la zona indicada.'],
 culture_h:['Culture et découvertes','Culture and discoveries','Cultura y descubrimientos'], culture_k:['Art · Histoire','Art · History','Arte · Historia'],
 culture_fr:['Cette rubrique est publiée en français uniquement.','This section is published in French only.','Esta sección se publica solo en francés.'],
 culture_s:['Rendez-vous artistiques près de chez nous','Art events nearby','Citas artísticas cercanas'], culture_none:['Aucune exposition validée pour cette édition','No validated exhibition for this edition','Ninguna exposición validada para esta edición'], culture_none_d:['Les dates et les lieux doivent être confirmés auprès des organisateurs.','Dates and venues must be confirmed with the organisers.','Las fechas y los lugares deben confirmarse con los organizadores.'],
 from_to:['Du {a} au {b}','From {a} to {b}','Del {a} al {b}'], official:['Informations officielles — {s}','Official information — {s}','Información oficial — {s}'],
 hist_h:['Ce jour-là, dans l’histoire','On this day in history','Un día como hoy en la historia'], hist_none:['Éphéméride en cours de documentation','Almanac being documented','Efeméride en preparación'], hist_none_d:['Aucun événement historique du jour n’a été validé pour cette édition.','No historical event of the day has been validated for this edition.','Ningún hecho histórico del día ha sido validado para esta edición.'],
 reperes_h:['Les repères','Guides','Datos útiles'], reperes_k:['Données publiques et méthode','Public data and method','Datos públicos y método'],
 weather_h:['Météo · {p}','Weather · {p}','El tiempo · {p}'], fuel_h:['Carburants · autour de {p}','Fuel · around {p}','Combustible · cerca de {p}'],
 transp:['Transparence éditoriale','Editorial transparency','Transparencia editorial'], last_ed:['Dernière édition enregistrée : {d}','Last saved edition: {d}','Última edición guardada: {d}'], coll:['collecte du {t}','collected {t}','recogida el {t}'], none_w:['aucune','none','ninguna'],
 reliab:['La fiabilité d’une source signifie que son origine est connue ; elle ne garantit pas que toute affirmation publiée est exacte.','A source being reliable means its origin is known; it does not guarantee every published claim is accurate.','La fiabilidad de una fuente significa que se conoce su origen; no garantiza que toda afirmación publicada sea exacta.'],
 c_news:['Actualités','News','Noticias'], c_weather:['Météo','Weather','Tiempo'], c_fuel:['Carburants','Fuel','Combustible'], c_lit:['Liturgie','Liturgy','Liturgia'], avail:['Données disponibles','Data available','Datos disponibles'], unavail:['Indisponible','Unavailable','No disponible'],
 feeds_h:['Flux de presse contrôlés','Monitored press feeds','Flujos de prensa controlados'], feed_ok:['{n} titres récents','{n} recent headlines','{n} titulares recientes'], feed_ko:['Non exploitable','Not usable','No utilizable'], no_feed:['Aucun flux contrôlé pour le moment','No monitored feed for now','Ningún flujo controlado por ahora'],
 arch_h:['Mes archives','My archive','Mi archivo'], arch_k:['Relecture et réglages','Reading back and settings','Relectura y ajustes'], old_h:['Les anciennes éditions','Past editions','Ediciones anteriores'],
 old_note:['Choisissez une date publiée. Les anciens prix et titres restent datés : ils ne sont pas présentés comme actuels.','Choose a published date. Old prices and headlines stay dated: they are not shown as current.','Elija una fecha publicada. Los precios y titulares antiguos siguen fechados: no se presentan como actuales.'],
 ed_lbl:['Édition','Edition','Edición'], latest_opt:['Édition la plus récente','Most recent edition','Edición más reciente'], refresh:['Actualiser','Refresh','Actualizar'], no_arch:['Aucune archive publiée','No archive published','Ningún archivo publicado'], ed_sel:['Édition sélectionnée : {d}','Selected edition: {d}','Edición seleccionada: {d}'],
 fav_h:['Mes articles favoris','My saved items','Mis favoritos'], fav_search:['Rechercher dans les favoris','Search saved items','Buscar en favoritos'], fav_ph:['Rechercher par titre ou rédaction','Search by title or newsroom','Buscar por título o redacción'], fav_none:['Aucun sujet enregistré','Nothing saved','Nada guardado'], fav_none_d:['Ouvrez Le journal, puis touchez l’étoile d’un sujet à conserver.','Open the news, then tap the star of a topic to keep.','Abra las noticias y toque la estrella de un tema para guardarlo.'],
 prefs:['Préférences de lecture','Reading preferences','Preferencias de lectura'], typo:['Typographie','Typography','Tipografía'], smaller:['Réduire la taille du texte','Decrease text size','Reducir el tamaño del texto'], bigger:['Augmenter la taille du texte','Increase text size','Aumentar el tamaño del texto'],
 look:['Apparence','Appearance','Apariencia'], th_auto:['Automatique','Automatic','Automático'], th_light:['Claire','Light','Claro'], th_dark:['Sombre','Dark','Oscuro'], ink:['Couleur de l’encre secondaire','Secondary ink colour','Color de tinta secundario'], lang_h:['Langue','Language','Idioma'],
 col0:['Or','Gold','Oro'], col1:['Argent','Silver','Plata'], col2:['Sépia','Sepia','Sepia'], col3:['Ardoise','Slate','Pizarra'],
 charter_h:['Charte de LA BONNE INFO','LA BONNE INFO charter','Carta de LA BONNE INFO'],
 charter:['Les synthèses croisent plusieurs médias de sensibilités et de pays différents et attribuent chaque affirmation contestée à sa source. Un sujet politique ou de société n’est publié que s’il s’appuie sur des médias de sensibilités différentes. Elles sont rédigées automatiquement à partir des titres et résumés publiés ; les sources sont toujours indiquées. Les chiffres sont horodatés. Une information absente n’est pas remplacée par une invention.','The summaries cross-check several outlets of different leanings and countries and attribute each contested claim to its source. A political or social topic is only published if it relies on outlets of different leanings. They are written automatically from published headlines and abstracts; sources are always shown. Figures are timestamped. Missing information is never replaced by invention.','Los resúmenes contrastan varios medios de distintas sensibilidades y países y atribuyen cada afirmación discutida a su fuente. Un tema político o social solo se publica si se apoya en medios de distintas sensibilidades. Se redactan automáticamente a partir de titulares y extractos publicados; las fuentes siempre se indican. Las cifras llevan fecha y hora. Una información ausente no se sustituye por una invención.'],
 tp_politique:['Politique','Politics','Política'], tp_economie:['Économie','Economy','Economía'], tp_societe:['Société','Society','Sociedad'], tp_justice:['Justice et faits divers','Justice and crime','Justicia y sucesos'], tp_sport:['Sport','Sport','Deportes'], tp_culture:['Culture et médias','Culture and media','Cultura y medios'], tp_sciences_tech:['Sciences et technologies','Science and technology','Ciencia y tecnología'], tp_sante:['Santé','Health','Salud'], tp_environnement:['Environnement et climat','Environment and climate','Medio ambiente y clima'], tp_international:['International','World affairs','Internacional'],
 flt_all:['Tous','All','Todos'], flt_mine:['Pour vous','For you','Para usted'], for_you:['Pour vous','For you','Para usted'], other_fr:['Autres sujets · France','Other topics · France','Otros temas · Francia'], other_world:['Autres sujets · International','Other topics · World','Otros temas · Internacional'], hello:['Bonjour {n}','Hello {n}','Hola {n}'],
 no_match:['Aucun sujet récent ne correspond à vos centres d’intérêt pour le moment. Les autres sujets sont affichés ci-dessous.','No recent topic matches your interests right now. Other topics are shown below.','Ningún tema reciente coincide con sus intereses por ahora. Los demás temas aparecen abajo.'],
 topics_pending:['Vos centres d’intérêt seront pris en compte à la prochaine mise à jour des synthèses : les sujets actuels n’ont pas encore de rubrique.','Your interests will be applied at the next summary update: current topics have no category yet.','Sus intereses se aplicarán en la próxima actualización de los resúmenes: los temas actuales aún no tienen categoría.'],
 empty_filter:['Aucun sujet dans cette catégorie pour le moment.','No topic in this category right now.','Ningún tema en esta categoría por ahora.'], topics_lbl:['Rubriques','Categories','Categorías'],
 div_line:['Médias : {m} · Pays : {c} · Langues : {l}','Outlets: {m} · Countries: {c} · Languages: {l}','Medios: {m} · Países: {c} · Idiomas: {l}'],
 s_plain:['En clair','In plain words','En pocas palabras'],
 chart_src:['Chiffres cités par {s}','Figures quoted by {s}','Cifras citadas por {s}'],
 chart_note:['Graphique construit uniquement avec les chiffres présents dans l’article cité.','Chart built only from the figures found in the cited article.','Gráfico elaborado solo con las cifras que aparecen en el artículo citado.'],
 archived_chip:['Édition archivée','Archived edition','Edición archivada'],
 previous_edition:['Édition précédente','Previous edition','Edición anterior'],
 stale_note:['<strong>Cette édition n’est pas celle du jour.</strong> Édition du {d}. Quatre éditions sont prévues chaque jour.','<strong>This is not today’s edition.</strong> Edition of {d}. Four editions are scheduled each day.','<strong>Esta no es la edición de hoy.</strong> Edición del {d}. Se programan cuatro ediciones al día.'],
 see_map:['Voir la carte ›','See the map ›','Ver el mapa ›'],
 event_img_credit:['Visuel : {s}','Image: {s}','Imagen: {s}'],
 loading:['Chargement du journal…','Loading…','Cargando…'], date_na:['Date non indiquée','Date not given','Fecha no indicada'], badge_arch:['Édition archivée','Archived edition','Edición archivada'],
 alert_load:['Cette édition ne peut pas être chargée pour le moment.','This edition cannot be loaded right now.','Esta edición no se puede cargar ahora.']
};
Object.assign(D,{
 lead_tied:['Parmi les sujets les plus couverts dans notre veille : {c}/{n} médias français suivis.','Among the most covered topics in our monitoring: {c}/{n} French outlets followed.','Entre los temas más cubiertos en nuestro seguimiento: {c}/{n} medios franceses seguidos.'],source_image:['Image du média : {s}','Image from outlet: {s}','Imagen del medio: {s}'],history_section:['Ce jour-là, dans l’histoire','On this day in history','Un día como hoy en la historia'],lead_coverage:['Sujet le plus couvert dans notre veille : {c}/{n} médias français suivis.','Most covered topic in our monitoring: {c}/{n} French outlets followed.','Tema más cubierto en nuestro seguimiento: {c}/{n} medios franceses seguidos.'],lead_majority:['Majorité des médias suivis.','Majority of monitored outlets.','Mayoría de medios seguidos.'],sources_show:['Voir les sources','View sources','Ver fuentes'],feed_local:['Local','Local','Local'],feed_intro:['Le contexte, le fait, l’enjeu. Des sources pour vous faire votre propre idée.','Context, fact, the issue. Sources to form your own view.','Contexto, hecho, cuestión. Fuentes para formar tu propia opinión.'],
 feed_counts:['Cette édition : {p} positives · {n} négatives · {u} neutres ou non classées. France : {f} · International : {w} · Local : {l}.','This edition: {p} positive · {n} negative · {u} neutral or unclassified. France: {f} · World: {w} · Local: {l}.','Esta edición: {p} positivas · {n} negativas · {u} neutras o sin clasificar. Francia: {f} · Internacional: {w} · Local: {l}.'],
 feed_prev:['‹ Précédente','‹ Previous','‹ Anterior'],feed_next:['Info suivante','Next story','Siguiente noticia'],feed_progress:['Info {i} sur {n}','Story {i} of {n}','Noticia {i} de {n}'],feed_end:['Vous avez terminé cette édition.','You have finished this edition.','Has terminado esta edición.'],feed_culture:['La culture du jour','Today’s culture','La cultura del día'],
 stakes_title:['Les enjeux','What is at stake','Lo que está en juego'],reading_aid:['Schéma de lecture','Reading guide','Esquema de lectura'],art_h:['Quatre découvertes culturelles','Four cultural discoveries','Cuatro descubrimientos culturales'],art_photo:['Un jour, une photo','A photo a day','Una foto al día'],art_classic:['Un jour, une œuvre','A work a day','Una obra al día'],art_song:['Un jour, une chanson','A song a day','Una canción al día'],art_film:['Un jour, un film','A film a day','Una película al día'],art_none:['Aucune œuvre documentée disponible pour cette édition.','No documented work available for this edition.','No hay obra documentada disponible para esta edición.'],
 art_who:['Qui ?','Who?','¿Quién?'],art_what:['Quoi ?','What?','¿Qué?'],art_where:['Où ?','Where?','¿Dónde?'],art_when:['Quand ?','When?','¿Cuándo?'],art_how:['Comment ?','How?','¿Cómo?'],art_why:['Pourquoi ?','Why?','¿Por qué?'],art_relation:['Le lien avec aujourd’hui','The link with today','El vínculo con hoy'],image_enlarge:['Agrandir l’image {n}','Enlarge image {n}','Ampliar imagen {n}']
});
Object.assign(D,{
 feast_title:['Fête du jour','Today’s name day','Fiesta del día'],feast_unknown:['Non documentée pour cette édition','Not documented for this edition','No documentada para esta edición'],
 history_today:['C’était un {d}','It was on {d}','Fue un {d}'],history_more:['Découvrir son histoire','Discover its story','Descubrir su historia'],
 feedback_title:['Partage','Share feedback','Compartir opinión'],feedback_pending:['Un espace privé de retour sera disponible prochainement. Aucun message n’est transmis actuellement.','A private feedback area will be available later. No message is sent currently.','Un espacio privado de opinión estará disponible próximamente. Actualmente no se envía ningún mensaje.']
});
const EXTRA_I18N={"topline":["Nachrichten ohne Aufregung","Notizie senza clamore","أخبار بلا ضجيج","新闻，无需喧嚣"],"kicker":["Unparteiisches Tagesmedium","Quotidiano apartitico","صحيفة يومية غير حزبية","非党派日报"],"tagline":["Lernen, um zu verstehen","Imparare per comprendere","نتعلم لنفهم","学习，为了理解"],"nav_journal":["Aktuell","Notizie","الأخبار","新闻"],"nav_culture":["Kultur","Cultura","الثقافة","文化"],"menu":["Rubriken","Sezioni","الأقسام","栏目"],"edition_of":["Ausgabe vom {d}","Edizione del {d}","عدد {d}","{d} 版"],"no_edition":["Keine Ausgabe","Nessuna edizione","لا يوجد عدد","暂无刊期"],"no_edition_b":["<strong>Keine geprüfte Ausgabe verfügbar.</strong> Es werden keine erfundenen Artikel angezeigt.","<strong>Nessuna edizione verificata disponibile.</strong> Nessun articolo inventato sarà pubblicato.","<strong>لا يوجد عدد موثّق.</strong> لن تُعرض أخبار مختلقة。","<strong>暂无已核实的刊期。</strong> 不会显示虚构新闻。"],"offline":["<strong>Offline.</strong> Gespeicherte Daten vom {d}; sie können veraltet sein.","<strong>Offline.</strong> Dati salvati del {d}; potrebbero non essere aggiornati.","<strong>دون اتصال.</strong> بيانات محفوظة بتاريخ {d} وقد تكون قديمة.","<strong>离线阅读。</strong> 数据保存于 {d}，可能已过时。"],"banner_ok":["<strong>Letzte Analyse: {t}.</strong> {n} Themen aus {m} Medienartikeln. Automatische Zusammenfassungen: Quellen prüfen.","<strong>Ultima analisi: {t}.</strong> {n} temi da {m} articoli. Sintesi automatiche: verifica le fonti.","<strong>آخر تحليل: {t}.</strong> {n} موضوعًا من {m} مقالًا. ملخصات آلية؛ تحقّق من المصادر.","<strong>最近分析：{t}。</strong> {n} 个主题参考 {m} 篇媒体文章。自动生成摘要，请核查来源。"],"banner_raw":["<strong>Zusammenfassungen derzeit nicht verfügbar.</strong> Nur Originalüberschriften werden angezeigt.","<strong>Sintesi non disponibili.</strong> Sono mostrati solo i titoli originali.","<strong>الملخصات غير متاحة حاليًا.</strong> تُعرض العناوين الأصلية فقط.","<strong>摘要暂不可用。</strong> 仅显示媒体原始标题。"],"s_context":["Hintergrund","Contesto","السياق","背景"],"s_summary":["Was passiert ist","Il fatto","ما حدث","事实"],"s_stakes":["Die zentrale Frage","La questione principale","القضية الرئيسية","核心问题"],"s_sources":["Quellen","Fonti","المصادر","来源"],"s_single":["Nur eine Quelle: bitte gegenprüfen.","Un’unica fonte: verifica con altre fonti.","مصدر واحد فقط؛ تحقّق من مصادر أخرى.","仅有一个来源，请进一步核实。"],"s_image":["Bild: {s}","Immagine: {s}","الصورة: {s}","图片：{s}"],"s_notrans":["Übersetzung nicht verfügbar: französischer Originaltext.","Traduzione non disponibile: testo originale francese.","الترجمة غير متاحة: النص الفرنسي الأصلي.","暂无翻译，显示法语原文。"],"save":["Thema speichern","Salva la notizia","حفظ الخبر","收藏新闻"],"unsave":["Aus Favoriten entfernen","Rimuovi dai preferiti","إزالة من المفضلة","取消收藏"],"raw_from":["Originalüberschrift des Mediums","Titolo originale della testata","العنوان الأصلي للمصدر","媒体原始标题"],"raw_orig":["Originalartikel lesen","Leggi l’articolo originale","اقرأ المقال الأصلي","阅读原文"],"france":["Frankreich","Francia","فرنسا","法国"],"world":["International","Internazionale","دولي","国际"],"weather":["Wetter","Meteo","الطقس","天气"],"culture_view":["Kultur und Perspektive","Cultura e prospettiva","الثقافة والرؤية","文化与视野"],"journal_k":["Aktuelles, Quellenvergleich","Attualità, sintesi incrociata","أخبار ومقارنة المصادر","时事，多源核实"],"raw_intro":["Originalüberschriften ohne unabhängige Inhaltsprüfung.","Titoli originali senza verifica indipendente dei contenuti.","عناوين المصادر دون تحقق مستقل من المحتوى.","原始标题，内容未经独立核实。"],"empty_news":["Keine aktuellen überprüfbaren Themen","Nessuna notizia recente verificabile","لا أخبار حديثة قابلة للتحقق","暂无可核实的近期新闻"],"empty_news_d":["Quellen fehlen oder Artikel sind zu alt.","Fonti non disponibili o articoli troppo vecchi.","المصادر غير متاحة أو المقالات قديمة.","新闻源不可用或文章已过时。"],"around":["In der Nähe von {n}","Vicino a {n}","بالقرب من {n}","{n} 附近"],"m_gps":["Ihr Standort","La tua posizione","موقعك","您的位置"],"m_manual":["Gewählter Ort","Località scelta","المكان المختار","已选城市"],"m_default":["Standardort","Località predefinita","الموقع الافتراضي","默认地点"],"geo_btn":["Standort ermitteln","Localizzami","تحديد موقعي","定位我"],"searching":["Suche…","Ricerca…","جارٍ البحث…","正在搜索…"],"city_ph":["Oder Ort suchen…","Oppure cerca una città…","أو ابحث عن مدينة…","或搜索城市…"],"city_btn":["Suchen","Cerca","بحث","搜索"],"city_lbl":["Ort suchen","Cerca una città","ابحث عن مدينة","搜索城市"],"privacy":["Die gewählte Stadt bleibt auf diesem Gerät. Die Suche nutzt gerundete Koordinaten oder den eingegebenen Namen bei Geodatendiensten.","La città scelta resta su questo dispositivo. La ricerca usa coordinate arrotondate o il nome inserito con servizi di geolocalizzazione.","تبقى المدينة المختارة على جهازك. يستخدم البحث الإحداثيات التقريبية أو الاسم المدخل لدى خدمات تحديد المواقع.","所选城市保存在设备上。城市搜索向定位服务发送近似坐标或输入的城市名。"],"allow":["Standortzugriff im Browser erlauben…","Consenti la posizione nel browser…","اسمح بالوصول إلى موقعك في المتصفح…","请在浏览器中允许定位…"],"denied":["Standortzugriff verweigert. Suchen Sie einen Ort.","Posizione negata. Cerca una città.","رُفض الوصول إلى الموقع. ابحث عن مدينة.","定位权限被拒绝，请搜索城市。"],"notfound":["Standort nicht gefunden. Suchen Sie einen Ort.","Posizione non trovata. Cerca una città.","تعذر تحديد الموقع. ابحث عن مدينة.","未找到位置，请搜索城市。"],"nocity":["Kein Ort gefunden.","Nessuna città trovata.","لم تُعثر على مدينة.","未找到城市。"],"searchko":["Suche derzeit nicht verfügbar.","Ricerca al momento non disponibile.","البحث غير متاح حاليًا.","搜索暂不可用。"],"w_rain":["Maximale Regenwahrscheinlichkeit: {p} %.","Probabilità massima di pioggia: {p} %.","أعلى احتمال للمطر: {p}٪.","最高降雨概率：{p}%。"],"w0":["Klar","Sereno","صحو","晴"],"w3":["Teilweise bewölkt","Parzialmente nuvoloso","غائم جزئيًا","多云"],"w48":["Nebel","Nebbia","ضباب","雾"],"w57":["Nieselregen","Pioviggine","رذاذ","毛毛雨"],"w67":["Regen","Pioggia","مطر","雨"],"w77":["Schnee","Neve","ثلج","雪"],"w82":["Schauer","Rovesci","زخات","阵雨"],"w95":["Gewitter","Temporali","عواصف رعدية","雷暴"],"wx":["Wechselhaft","Variabile","طقس متقلب","天气多变"],"na":["Nicht verfügbar","Non disponibile","غير متاح","不可用"],"culture_h":["Kultur und Entdeckungen","Cultura e scoperte","الثقافة والاكتشافات","文化与探索"],"culture_k":["Kunst · Geschichte","Arte · Storia","الفن · التاريخ","艺术 · 历史"],"culture_s":["Kunstveranstaltungen in der Nähe","Eventi artistici vicini","فعاليات فنية قريبة","附近的艺术活动"],"from_to":["Vom {a} bis {b}","Dal {a} al {b}","من {a} إلى {b}","{a} 至 {b}"],"official":["Offizielle Informationen — {s}","Informazioni ufficiali — {s}","المعلومات الرسمية — {s}","官方信息 — {s}"],"history_section":["Heute in der Geschichte","Accadde oggi","في مثل هذا اليوم","历史上的今天"],"hist_none":["Historischer Kalender in Vorbereitung","Almanacco in preparazione","يُعدّ التقويم التاريخي","历史资料整理中"],"hist_none_d":["Kein historisches Ereignis für diese Ausgabe bestätigt.","Nessun evento storico verificato per questa edizione.","لم يُوثّق حدث تاريخي لهذا العدد.","本期暂无已核实的历史事件。"],"fav_h":["Meine Favoriten","I miei preferiti","المفضلة","我的收藏"],"fav_search":["Favoriten durchsuchen","Cerca nei preferiti","البحث في المفضلة","搜索收藏"],"fav_ph":["Nach Titel oder Medium suchen","Cerca per titolo o testata","ابحث حسب العنوان أو المصدر","按标题或媒体搜索"],"fav_none":["Keine gespeicherten Themen","Nessuna notizia salvata","لا أخبار محفوظة","暂无收藏"],"fav_none_d":["Tippen Sie auf den Stern eines Themas.","Tocca la stella della notizia.","اضغط على نجمة الخبر لحفظه.","点击新闻旁的星标收藏。"],"prefs":["Leseeinstellungen","Preferenze di lettura","تفضيلات القراءة","阅读设置"],"typo":["Schrift","Caratteri","الخط","字体"],"smaller":["Text verkleinern","Riduci il testo","تصغير النص","缩小字号"],"bigger":["Text vergrößern","Ingrandisci il testo","تكبير النص","增大字号"],"look":["Darstellung","Aspetto","المظهر","外观"],"th_auto":["Automatisch","Automatico","تلقائي","自动"],"th_light":["Hell","Chiaro","فاتح","浅色"],"th_dark":["Dunkel","Scuro","داكن","深色"],"ink":["Akzentfarbe","Colore d’accento","لون التمييز","强调色"],"lang_h":["Sprache","Lingua","اللغة","语言"],"col0":["Gold","Oro","ذهبي","金色"],"col1":["Silber","Argento","فضي","银色"],"col2":["Bronze","Bronzo","برونزي","铜色"],"col3":["Schiefer","Ardesia","أردوازي","石板灰"],"charter_h":["Leitlinien von LA BONNE INFO","Carta di LA BONNE INFO","ميثاق LA BONNE INFO","LA BONNE INFO 编辑准则"],"charter":["Wir vergleichen Medien mit verschiedenen Perspektiven und nennen die Quellen. Zusammenfassungen sind automatisch erstellt; fehlende Informationen werden nicht erfunden.","Confrontiamo testate con punti di vista diversi e citiamo le fonti. Le sintesi sono automatiche; le informazioni mancanti non vengono inventate.","نقارن مصادر إعلامية مختلفة وننسب المعلومات إلى مصادرها. الملخصات آلية، ولا نختلق المعلومات الناقصة.","我们比较不同立场的媒体，并标明来源。摘要自动生成，不编造缺失的信息。"],"tp_politique":["Politik","Politica","السياسة","政治"],"tp_economie":["Wirtschaft","Economia","الاقتصاد","经济"],"tp_societe":["Gesellschaft","Società","المجتمع","社会"],"tp_justice":["Justiz und Ereignisse","Giustizia e cronaca","القضاء والحوادث","司法与社会事件"],"tp_sport":["Sport","Sport","الرياضة","体育"],"tp_culture":["Kultur und Medien","Cultura e media","الثقافة والإعلام","文化与媒体"],"tp_sciences_tech":["Wissenschaft und Technik","Scienza e tecnologia","العلوم والتقنية","科学与技术"],"tp_sante":["Gesundheit","Salute","الصحة","健康"],"tp_environnement":["Umwelt und Klima","Ambiente e clima","البيئة والمناخ","环境与气候"],"tp_international":["International","Internazionale","دولي","国际"],"hello":["Hallo {n}","Ciao {n}","مرحبًا {n}","您好，{n}"],"div_line":["Medien: {m} · Länder: {c} · Sprachen: {l}","Testate: {m} · Paesi: {c} · Lingue: {l}","وسائل الإعلام: {m} · البلدان: {c} · اللغات: {l}","媒体：{m} · 国家：{c} · 语言：{l}"],"s_plain":["Klar erklärt","In parole semplici","بوضوح","通俗解读"],"chart_src":["Zahlen laut {s}","Dati citati da {s}","الأرقام نقلًا عن {s}","数据来源：{s}"],"archived_chip":["Archivierte Ausgabe","Edizione archiviata","عدد مؤرشف","往期刊物"],"previous_edition":["Vorherige Ausgabe","Edizione precedente","العدد السابق","上一期"],"stale_note":["<strong>Nicht die heutige Ausgabe.</strong> Ausgabe vom {d}. Vier Ausgaben täglich sind vorgesehen.","<strong>Non è l’edizione di oggi.</strong> Edizione del {d}. Sono previste quattro edizioni al giorno.","<strong>هذا ليس عدد اليوم.</strong> عدد {d}. من المقرر نشر أربعة أعداد يومياً.","<strong>非今日刊期。</strong> {d}版。每天计划发布四期。"],"event_img_credit":["Bild: {s}","Immagine: {s}","الصورة: {s}","图片：{s}"],"date_na":["Datum nicht angegeben","Data non indicata","التاريخ غير محدد","日期未注明"],"sources_show":["Quellen anzeigen","Mostra le fonti","عرض المصادر","查看来源"],"feed_local":["Lokal","Locale","محلي","本地"],"feed_intro":["Hintergrund, Fakten, Bedeutung. Quellen für ein eigenes Urteil.","Contesto, fatto, posta in gioco. Fonti per farti una tua idea.","السياق والحدث وأهميته. مصادر تساعدك على تكوين رأيك.","背景、事实、影响。通过来源形成自己的判断。"],"feed_counts":["Diese Ausgabe: {p} positiv · {n} negativ · {u} neutral oder unklassifiziert. Frankreich: {f} · International: {w} · Lokal: {l}.","Questa edizione: {p} positive · {n} negative · {u} neutre o non classificate. Francia: {f} · Internazionale: {w} · Locale: {l}.","هذا العدد: {p} إيجابية · {n} سلبية · {u} محايدة أو غير مصنفة. فرنسا: {f} · دولي: {w} · محلي: {l}.","本期：{p} 条正面 · {n} 条负面 · {u} 条中性或未分类。法国：{f} · 国际：{w} · 本地：{l}。"],"feed_prev":["‹ Zurück","‹ Precedente","السابق","上一条"],"feed_next":["Nächste Nachricht","Prossima notizia","الخبر التالي","下一条新闻"],"feed_progress":["Nachricht {i} von {n}","Notizia {i} di {n}","الخبر {i} من {n}","第 {i} 条，共 {n} 条"],"feed_end":["Sie haben diese Ausgabe gelesen.","Hai terminato questa edizione.","انتهيت من قراءة هذا العدد.","您已读完本期。"],"feed_culture":["Kultur des Tages","La cultura del giorno","ثقافة اليوم","每日文化"],"stakes_title":["Worum es geht","La posta in gioco","القضايا المهمة","重要影响"],"reading_aid":["Lesehilfe","Schema di lettura","مخطط القراءة","阅读示意"],"art_h":["Vier Kulturentdeckungen","Quattro scoperte culturali","أربعة اكتشافات ثقافية","四项文化发现"],"art_photo":["Ein Foto pro Tag","Un giorno, una foto","صورة كل يوم","每日一张照片"],"art_classic":["Ein Kunstwerk pro Tag","Un giorno, un’opera","عمل فني كل يوم","每日一件艺术品"],"art_song":["Ein Lied pro Tag","Un giorno, una canzone","أغنية كل يوم","每日一首歌"],"art_film":["Ein Film pro Tag","Un giorno, un film","فيلم كل يوم","每日一部电影"],"art_none":["Keine dokumentierte Entdeckung für diese Ausgabe.","Nessuna scoperta documentata per questa edizione.","لا اكتشاف موثّق لهذا العدد.","本期暂无已核实的文化内容。"],"art_who":["Wer?","Chi?","من؟","谁？"],"art_what":["Was?","Cosa?","ماذا؟","什么？"],"art_where":["Wo?","Dove?","أين؟","哪里？"],"art_when":["Wann?","Quando?","متى؟","何时？"],"art_how":["Wie?","Come?","كيف؟","如何？"],"art_why":["Warum?","Perché?","لماذا؟","为何？"],"art_relation":["Der Bezug zu heute","Il legame con oggi","الصلة باليوم","与今天的联系"],"image_enlarge":["Bild vergrößern {n}","Ingrandisci l’immagine {n}","تكبير الصورة {n}","放大图片 {n}"],"feast_title":["Namenstag","Onomastico del giorno","اسم قديس اليوم","今日命名日"],"feast_unknown":["Für diese Ausgabe nicht dokumentiert","Non documentato per questa edizione","غير موثّق لهذا العدد","本期暂无资料"],"history_today":["Es war am {d}","Era il {d}","كان ذلك في {d}","那一天是{d}"],"history_more":["Die Geschichte entdecken","Scopri la storia","اكتشف القصة","了解历史"],"feedback_title":["Teilen","Condividi","مشاركة","分享"],"feedback_pending":["Privater Feedbackbereich in Vorbereitung. Noch werden keine Nachrichten gesendet.","Lo spazio privato per i commenti è in preparazione. Nessun messaggio viene inviato.","مساحة الملاحظات الخاصة قيد الإعداد. لا تُرسل رسائل حاليًا.","私人反馈区正在准备中，目前不会发送消息。"],"map_show":["Karte anzeigen","Mostra la mappa","عرض الخريطة","显示地图"],"map_hide":["Karte ausblenden","Nascondi la mappa","إخفاء الخريطة","隐藏地图"],"map_priv_w":["OpenStreetMap, offizielle Grenzen, Open-Meteo und RainViewer erhalten Ihre IP-Adresse und die angezeigte Region erst nach Ihrem Klick.","OpenStreetMap, confini ufficiali, Open-Meteo e RainViewer ricevono il tuo indirizzo IP e l’area visualizzata solo dopo il clic.","لا تتلقى خدمات الخرائط والطقس عنوان IP والمنطقة المعروضة إلا بعد النقر.","仅在点击后，地图和天气服务才会收到您的 IP 地址及显示区域。"],"map_fail":["Karte konnte nicht geladen werden.","Impossibile caricare la mappa.","تعذر تحميل الخريطة.","地图加载失败。"],"map_w_h":["Wetterkarte · {p}","Mappa meteo · {p}","خريطة الطقس · {p}","天气地图 · {p}"],"map_w_dept":["Wetterkarte des Départements · {p}","Mappa meteo del dipartimento · {p}","خريطة طقس الإقليم · {p}","省级天气地图 · {p}"],"map_dept_ko":["Grenzen nicht verfügbar; Karte zeigt den Ort.","Confini non disponibili; mappa centrata sulla città.","الحدود غير متاحة؛ الخريطة تتمركز حول المدينة.","行政区边界不可用，地图居中于城市。"],"map_dept_unknown":["Département nicht ermittelt; Karte zeigt den gewählten Ort.","Dipartimento non individuato; mappa centrata sul luogo scelto.","لم يُحدد الإقليم؛ الخريطة تعرض الموقع المختار.","未确定行政区，显示所选地点。"],"map_forecast":["Vorhersage {d} · Open-Meteo · Min./Max. und Regenwahrscheinlichkeit.","Previsioni {d} · Open-Meteo · min/max e probabilità di pioggia.","توقعات {d} · Open-Meteo · الحرارة واحتمال المطر.","{d} 预报 · Open-Meteo · 最低/最高温及降雨概率。"],"map_forecast_ko":["Vorhersage derzeit nicht verfügbar.","Previsioni al momento non disponibili.","التوقعات غير متاحة حاليًا.","预报暂不可用。"],"map_w_local":["Nur Vorhersage für den Ort.","Solo previsioni della località.","توقعات المدينة فقط.","仅显示城市预报。"],"map_radar":["Regenradar: {t}","Radar pioggia: {t}","رادار الأمطار: {t}","降雨雷达：{t}"],"map_radar_ko":["Regenradar nicht verfügbar.","Radar pioggia non disponibile.","رادار الأمطار غير متاح.","降雨雷达不可用。"],"map_you":["Sie sind hier","Sei qui","أنت هنا","您在这里"],"ob_title":["Willkommen bei LA BONNE INFO","Benvenuto su LA BONNE INFO","مرحبًا بك في LA BONNE INFO","欢迎来到 LA BONNE INFO"],"ob_sub":["Richten Sie Ihr Leseprofil ein.","Crea il tuo profilo di lettura.","أنشئ ملف القراءة الخاص بك.","设置您的阅读偏好。"],"ob_lang":["Sprache","Lingua","اللغة","语言"],"ob_name":["Vorname oder Spitzname (optional)","Nome o soprannome (facoltativo)","الاسم أو اللقب (اختياري)","姓名或昵称（可选）"],"ob_name_ph":["Ihr Vorname","Il tuo nome","اسمك","您的名字"],"ob_interests":["Ihre Interessen","I tuoi interessi","اهتماماتك","您的兴趣"],"ob_hint":["Wählen Sie beliebig viele Themen.","Scegli tutti i temi che vuoi.","اختر ما تشاء من المواضيع.","可选择任意多个主题。"],"ob_start":["Starten","Inizia","ابدأ","开始"],"ob_skip":["Jetzt überspringen","Salta per ora","تخطَّ الآن","暂时跳过"],"ob_note":["Ihr Profil bleibt nur auf diesem Gerät. Kein Konto, kein Passwort.","Il profilo resta sul dispositivo. Nessun account o password.","يبقى ملفك على هذا الجهاز. لا حساب ولا كلمة مرور.","个人资料仅保存在本设备，无需账户或密码。"],"prof_h":["Mein Profil","Il mio profilo","ملفي الشخصي","我的资料"],"prof_name":["Vorname oder Spitzname","Nome o soprannome","الاسم أو اللقب","姓名或昵称"],"prof_interests":["Interessen","Interessi","الاهتمامات","兴趣"],"prof_note":["Nur auf diesem Gerät gespeichert. Profilcode für Übertragung exportieren.","Salvato su questo dispositivo. Esporta il codice per trasferirlo.","محفوظ على هذا الجهاز؛ صدّر الرمز لنقله.","仅保存在本设备，可导出资料代码进行转移。"],"prof_export":["Profilcode kopieren","Copia il codice profilo","نسخ رمز الملف","复制资料代码"],"prof_copied":["Code kopiert.","Codice copiato.","تم نسخ الرمز.","代码已复制。"],"prof_copy_ko":["Kopieren fehlgeschlagen: Code unten auswählen.","Copia non riuscita: seleziona il codice qui sotto.","تعذر النسخ؛ حدّد الرمز أدناه.","复制失败，请选择下方代码。"],"prof_import":["Profilcode importieren","Importa un codice profilo","استيراد رمز الملف","导入资料代码"],"prof_code_ph":["LBI1.… einfügen","Incolla LBI1.…","ألصق LBI1.…","粘贴 LBI1.…"],"prof_import_btn":["Importieren","Importa","استيراد","导入"],"prof_import_ok":["Profil importiert.","Profilo importato.","تم استيراد الملف.","已导入资料。"],"prof_import_ko":["Ungültiger Code.","Codice non valido.","رمز غير صالح.","代码无效。"],"prof_reset":["Profil zurücksetzen","Reimposta il profilo","إعادة ضبط الملف","重置资料"],"prof_none":["Keine Interessen ausgewählt.","Nessun interesse scelto.","لا اهتمامات محددة.","未选择兴趣。"],"lead_coverage":["In unserer Medienbeobachtung am häufigsten behandelt: {c}/{n} französische Medien.","Tema più coperto nel nostro monitoraggio: {c}/{n} testate francesi.","الموضوع الأكثر تناولًا في متابعتنا: {c} من {n} وسائل إعلام فرنسية.","本次媒体监测中报道最多的主题：{c}/{n} 家法国媒体。"],"lead_majority":["Mehrheit der beobachteten Medien.","Maggioranza delle testate seguite.","أغلبية وسائل الإعلام التي نتابعها.","已监测媒体中的多数。"],"lead_tied":["Unter den am häufigsten behandelten Themen: {c}/{n} französische Medien.","Tra i temi più coperti: {c}/{n} testate francesi.","من أكثر الموضوعات تناولًا: {c} من {n} وسائل إعلام فرنسية.","媒体监测中报道最多的主题之一：{c}/{n} 家法国媒体。"],"source_image":["Bild des Mediums: {s}","Immagine della testata: {s}","صورة المصدر الإعلامي: {s}","媒体图片：{s}"]};
function detectLang(){const n=(navigator.language||'fr').slice(0,2).toLowerCase();return LANGS[n]?n:'fr';}
let state = {tab:'une',theme:'dark',size:17,accent:'#90702C',saved:{},q:'',selectedDate:'',place:null,lang:null,profile:null,topic:'all'};
let placeUi = {msg:'',results:[],busy:false};
const DEFAULT_PLACE = {name:'Montaigu-Vendée',lat:46.97,lon:-1.31,country:'FR',mode:'default',region:'52',department:'85',departmentName:'Vendée',communeCode:'85146',communeName:'Montaigu-Vendée'};
const PALETTE = ['#90702C','#5A6067','#755C4A','#41474B'];
const NAV = [
 ['journal','nav_journal','<path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h8M8 16h5"/>']
];
let feedIndex=0, feedKey='';
try { const stored = JSON.parse(localStorage.getItem('lbi-v5') || '{}'); Object.assign(state, stored); } catch (_) {}
if (!LANGS[state.lang]) state.lang = detectLang();
state.tab = 'journal';
// Appliquer une seule fois la nouvelle charte aux anciens profils, sans effacer leurs données.
if(state.designVersion!=='city-20261228-v2'){state.theme='dark';state.accent='#90702C';state.designVersion='city-20261228-v2';persist();}
if(!PALETTE.includes(state.accent))state.accent='#90702C';
let data = null, latest = null, archiveIndex = [], loadStatus = 'loading', networkFailure = false;

D.feed_next_short=['Suivante ›','Next ›','Siguiente ›'];EXTRA_I18N.feed_next_short=['Weiter ›','Successiva ›','التالي ‹','下一条 ›'];
D.headline_label=['À LA UNE','TOP STORY','PORTADA'];EXTRA_I18N.headline_label=['SCHLAGZEILE','IN PRIMO PIANO','الخبر الرئيسي','头条'];
D.ai_image_note=['Illustration originale générée par IA (non documentaire).','Original AI-generated illustration (not documentary).','Ilustración original generada por IA (no documental).'];EXTRA_I18N.ai_image_note=['Originelle KI-generierte Illustration (kein Dokumentarfoto).','Illustrazione originale generata con IA (non documentaria).','رسم توضيحي أصلي مولّد بالذكاء الاصطناعي (ليس صورة وثائقية).','原创人工智能生成插图（非纪实照片）。'];
D.local_pref=['Ma ville pour les infos locales','My city for local news','Mi ciudad para noticias locales'];
EXTRA_I18N.local_pref=['Meine Stadt für lokale Nachrichten','La mia città per le notizie locali','مدينتي للأخبار المحلية','我的城市与本地新闻'];
D.lead_provisional=['Une provisoire : {c} rédactions françaises citées.','Provisional lead: {c} French newsrooms cited.','Portada provisional: {c} redacciones francesas citadas.'];
EXTRA_I18N.lead_provisional=['Vorläufiger Aufmacher: {c} zitierte französische Redaktionen.','Apertura provvisoria: {c} redazioni francesi citate.','خبر رئيسي مؤقت: {c} جهات إعلامية فرنسية مستشهد بها.','暂定头条：引用了 {c} 家法国媒体。'];
D.local_region=["Région", "Region", "Región"];EXTRA_I18N.local_region=["Region", "Regione", "المنطقة", "大区"];
D.local_department=["Département", "Department", "Departamento"];EXTRA_I18N.local_department=["Département", "Dipartimento", "المقاطعة", "省"];
D.local_commune=["Commune", "Town", "Municipio"];EXTRA_I18N.local_commune=["Gemeinde", "Comune", "البلدية", "市镇"];
D.local_near=["Près de chez vous · {n}", "Near you · {n}", "Cerca de ti · {n}"];EXTRA_I18N.local_near=["In Ihrer Nähe · {n}", "Vicino a te · {n}", "بالقرب منك · {n}", "您所在的地方 · {n}"];
D.local_count=["{n} actualités locales vérifiées", "{n} verified local stories", "{n} noticias locales verificadas"];EXTRA_I18N.local_count=["{n} geprüfte Lokalnachrichten", "{n} notizie locali verificate", "{n} أخبار محلية موثقة", "{n} 条已核实的本地资讯"];
D.local_none=["Pas encore d’actualité vérifiée pour ce lieu.", "No verified local stories for this place yet.", "Aún no hay noticias verificadas de este lugar."];EXTRA_I18N.local_none=["Noch keine geprüften Nachrichten für diesen Ort.", "Nessuna notizia verificata per questo luogo.", "لا أخبار موثقة لهذا المكان بعد.", "该地区暂无已核实资讯。"];
D.local_go=["Voir le local", "Local news", "Ver noticias locales"];EXTRA_I18N.local_go=["Lokalnachrichten", "Notizie locali", "الأخبار المحلية", "查看本地资讯"];
D.local_published=["Information publiée le", "Published", "Publicado el"];EXTRA_I18N.local_published=["Veröffentlicht am", "Pubblicato il", "نُشر في", "发布日期："];
function t(k, v){
 const row = D[k], idx=ORDER.indexOf(state.lang); let s = (idx>=3&&EXTRA_I18N[k]?.[idx-3]) || (row ? (row[idx] ?? row[0]) : k);
 if (v) for (const x in v) s = s.split('{'+x+'}').join(v[x]);
 return s;
}
const LOC = () => LANGS[state.lang][1];
const fmt = o => new Intl.DateTimeFormat(LOC(), Object.assign({timeZone:'Europe/Paris'}, o));
function place(){const p=state.place;return p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&p.name?p:DEFAULT_PLACE;}
function persist(){try {localStorage.setItem('lbi-v5', JSON.stringify({designVersion:state.designVersion,theme:state.theme,size:state.size,accent:state.accent,saved:state.saved,place:state.place,lang:state.lang,profile:state.profile}));}catch(_){}}
function esc(x){return String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function safeUrl(u){try{const p=new URL(String(u));return p.protocol==='https:'?p.href:null}catch(_){return null}}
function imageLocation(im,value){if(im?.kind==='graphic'&&/^data:image\/svg\+xml;base64,[A-Za-z0-9+/=]{1,40000}$/.test(String(value||'')))return value;if(im?.kind==='ai'&&/^\.\/assets\/culture\/[a-z0-9-]+\.webp$/.test(String(value||'')))return value;return safeUrl(value);}
function link(u,label,cl='link'){const valid=safeUrl(u);return valid?`<a href="${esc(valid)}" target="_blank" rel="noopener noreferrer" class="${cl}">${esc(label)}</a>`:'';}
function parseISO(value){const x=new Date(value);return Number.isFinite(x.getTime())?x:null;}
function fmtDatetime(v){const d=parseISO(v);return d?fmt({day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}).format(d):t('date_na');}
function fmtDate(v){if(!/^\d{4}-\d\d-\d\d$/.test(v||''))return t('date_na');return fmt({timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}).format(new Date(v+'T12:00:00Z'));}
function currentDay(){return new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
function mix(hex,other,fraction){const a=hex.match(/.{2}/g),b=other.match(/.{2}/g);if(!a||!b)return hex;return '#'+a.map((x,i)=>Math.round(parseInt(x,16)*(1-fraction)+parseInt(b[i],16)*fraction).toString(16).padStart(2,'0')).join('');}
function setTheme(){let accent=/^#[A-Fa-f0-9]{6}$/.test(state.accent)?state.accent:'#90702C';document.documentElement.dataset.theme=state.theme==='auto'?(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):state.theme;const dark=document.documentElement.dataset.theme==='dark';document.documentElement.style.setProperty('--olive',dark?mix(accent.slice(1),'FFFFFF',.56):accent);document.documentElement.style.setProperty('--fs',Math.max(15,Math.min(23,Number(state.size)||17))+'px');}
function isCurrentEdition(d,now=new Date()){
 if(!d)return false;
 const dayFmt=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'});
 const timeFmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const day=dayFmt.format(now);
 if(d.date===day)return true;
 const mins=x=>{const [h,m]=timeFmt.format(x).split(':').map(Number);return h*60+m;};
 if(mins(now)<22*60+45)return false;
 const tomorrow=new Date(day+'T12:00:00Z');tomorrow.setUTCDate(tomorrow.getUTCDate()+1);
 const stamp=new Date(d.storiesAt||d.generatedAt||'');
 // Une véritable édition de minuit, déjà datée du nouveau jour, peut paraître en avance.
 // Une édition datée d'hier ne sera jamais présentée comme celle d'aujourd'hui.
 return d.date===tomorrow.toISOString().slice(0,10)&&Number.isFinite(stamp.getTime())&&dayFmt.format(stamp)===day&&mins(stamp)>=22*60+45&&stamp<=now;
}
function isCurrent(){return isCurrentEdition(data);}

// ---------- Sujets synthétisés ----------
function normPlace(x){return String(x||'').replace(/\([^)]*\)/g,'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
function localStories(d,p=place()){
 const region=String(p.region||''),dep=String(p.department||''),code=String(p.communeCode||''),name=normPlace(p.communeName||p.name);
 if(p.country!=='FR'||!region||!d?.date)return [];
 const seed=(d.localPilot?.stories||[]).filter(s=>d.date>=d.localPilot.date&&s.validUntil>=d.date);
 const candidates=[...(d.localEditions?.[region]?.stories||[]),...seed];
 const slots=[['region',1],['department',1],['commune',3]],chosen=[],ids=new Set(),urls=new Set();
 const belongs=(s,level)=>{const a=s.localArea;if(!a||a.level!==level||String(a.region)!==region)return false;
  if(level==='region')return true;
  if(String(a.department)!==dep)return false;
  if(level==='department')return true;
  return code&&a.communeCode?String(a.communeCode)===code:!!name&&normPlace(a.name)===name;
 };
 for(const [level,n] of slots){let used=0;for(const s of candidates){if(used>=n)break;if(!s?.title||s.validUntil&&s.validUntil<d.date||ids.has(s.id)||!belongs(s,level))continue;
  const links=(s.sources||[]).map(x=>safeUrl(x.link)).filter(Boolean);if(!links.length||links.some(x=>urls.has(x)))continue;
  chosen.push(s);ids.add(s.id);links.forEach(x=>urls.add(x));used++;
 }}return chosen;
}
function storiesOf(d){const s=d?.stories||{};const l=localStories(d);return ((s.france||[]).length+(s.monde||[]).length+l.length)>0?{...s,local:l}:null;}
function allStories(d){const s=storiesOf(d);return s?[...(s.france||[]),...(s.monde||[]),...(s.local||[])]:[];}
function editionFeed(d,p=place()){
 const raw=d?.news||{}, st=d?.stories||{};
 const groups={france:[],monde:[],local:[]}, seen=new Set(), links=new Set();
 const input={france:[...(st.france||[]),...(raw.france||[])],monde:[...(st.monde||[]),...(raw.monde||[])],local:localStories(d,p)};
 for(const scope of Object.keys(groups)){for(const s of input[scope]){
  if(!s||!s.title)continue;
  const src=Array.isArray(s.sources)?s.sources.find(x=>safeUrl(x?.link)):null, rawLink=safeUrl(s.link), url=src?safeUrl(src.link):rawLink;
  if(!url||(!src&&(!s.source||!s.publishedAt)))continue;
  const id=s.id||url, sourceLinks=(s.sources||[]).map(x=>safeUrl(x?.link)).filter(Boolean);
  if(seen.has(id)||links.has(url)||sourceLinks.some(x=>links.has(x)))continue;
  seen.add(id);links.add(url);sourceLinks.forEach(x=>links.add(x));
  groups[scope].push({...s,_scope:scope,_raw:!src,_tone:src&&['positive','negative','neutral'].includes(s.valence)?s.valence:'unknown'});
 }}
 // L'ordre des vingt synthèses est arrêté dans le générateur. Pour une
 // édition corrigée/ancienne, appliquer exactement le même sélecteur partagé.
 if(globalThis.LBISelection){
  const selection=globalThis.LBISelection, selected=selection.previousVisible(d);
  if(selected.length){
   const ranked=selected.map(x=>({...x,_scope:selection.scope(x),_raw:false,_tone:['positive','negative','neutral'].includes(x.valence)?x.valence:'neutral'}));
   // Uniquement en secours pour les anciennes éditions : des titres bruts
   // peuvent occuper les places vides, jamais ceux d'une édition validée.
   const seenIds=new Set(ranked.map(x=>x.id)), urls=new Set(ranked.flatMap(x=>(x.sources||[]).map(y=>selection.canonicalLink(y.link))));
   for(const x of [...groups.france,...groups.monde].filter(x=>x._raw)){
    if(ranked.length>=20)break;
    const url=selection.canonicalLink(x.link);
    if(!url||urls.has(url)||seenIds.has(x.id))continue;
    ranked.push(x);urls.add(url);seenIds.add(x.id);
   }
   if(!d?.lead?.storyId&&ranked.length&&selection.coverage(ranked[0]))ranked[0]._fallbackLeadCount=selection.coverage(ranked[0]);
   return ranked.concat(groups.local);
  }
 }
 // Garder les quotas de sélection, puis classer les sujets selon les reprises françaises mesurées.
  const countFR=x=>new Set((x.sources||[]).filter(s=>s.country==='FR'&&s.name).map(s=>{const n=String(s.name).toLowerCase().trim();return n.startsWith('le monde')?'le monde':/^(france\s*24|rfi)(?:\b|\s|$)/.test(n)?'france médias monde':n;})).size;
 const coverageRank=x=>x._raw||x._scope==='local'?0:Number.isInteger(x.coverage?.count)?x.coverage.count:countFR(x);
 const distinctSources=x=>new Set((x.sources||[]).filter(a=>a.name).map(a=>a.name)).size;
 const compareImportance=(a,b)=>coverageRank(b)-coverageRank(a)||Number(a._raw)-Number(b._raw)||Number(a._scope==='local')-Number(b._scope==='local')||distinctSources(b)-distinctSources(a)||Number(b._scope==='france')-Number(a._scope==='france');
 for(const scope of ['france','monde'])groups[scope].sort(compareImportance);
 const day=Number(String(d?.date||'').slice(-2))||0, fr=day%2?7:6;
 const limits={local:0,france:10,monde:10}, toneNeed={positive:10,negative:10};
 const picked=[], used=new Set(), order=day%2?['france','monde']:['monde','france'];
 function take(item){if(!item||used.has(item))return false;picked.push(item);used.add(item);return true;}
 function count(scope,tone){return picked.filter(x=>(!scope||x._scope===scope)&&(!tone||x._tone===tone)).length;}
 for(const scope of order){for(const tone of ['positive','negative']){
  const n=Math.floor(limits[scope]/2);
  for(const item of groups[scope].filter(x=>x._tone===tone).slice(0,n))take(item);
 }}
 for(const scope of order)while(count(scope)<limits[scope]){
  const tone=count(null,'positive')<=count(null,'negative')?'positive':'negative', other=tone==='positive'?'negative':'positive';
  const pool=groups[scope].filter(x=>!used.has(x)&&!x._raw);
  const choice=pool.find(x=>x._tone===tone&&count(null,tone)<10)||pool.find(x=>x._tone===other&&count(null,other)<10)||pool.find(x=>x._tone==='neutral')||pool.find(x=>!x._raw)||pool[0];
  if(!take(choice))break;
 }
 // If local coverage or one tone is unavailable, use real remaining news; report actual counts.
 const rest=order.flatMap(x=>groups[x]).filter(x=>!used.has(x));
 for(const tone of ['positive','negative'])while(picked.length<20&&count(null,tone)<toneNeed[tone]){
  if(!take(rest.find(x=>!used.has(x)&&x._tone===tone)))break;
 }
 for(const item of [...rest.filter(x=>!x._raw),...rest.filter(x=>x._raw)]){if(picked.length>=20)break;take(item);}
 // Repair tone balance when there is a replacement in the same scope, preserving geographical quotas.
 for(const tone of ['positive','negative'])while(count(null,tone)<10){
  const pos=picked.findIndex(x=>x._tone!==tone&&(count(null,x._tone)>10||['neutral','unknown'].includes(x._tone))&&groups[x._scope].some(y=>y._tone===tone&&!used.has(y)));
  if(pos<0){
   const fallback=picked.findIndex(x=>x._tone!==tone&&(count(null,x._tone)>10||['neutral','unknown'].includes(x._tone)));
   const replacement=order.flatMap(x=>groups[x]).find(y=>y._tone===tone&&!used.has(y));
   if(fallback<0||!replacement)break;
   used.delete(picked[fallback]);picked[fallback]=replacement;used.add(replacement);continue;
  }
  const replacement=groups[picked[pos]._scope].find(y=>y._tone===tone&&!used.has(y));
  used.delete(picked[pos]);picked[pos]=replacement;used.add(replacement);
 }
 const lid=d?.lead?.storyId;
 let lead=lid&&order.flatMap(k=>groups[k]).find(x=>x.id===lid);
 if(!lead){
  // Éditions anciennes : comparer seulement les rédactions françaises réellement citées.
  // Il ne s'agit pas d'une mesure de majorité de la presse, et l'interface le signale.

  const candidates=[...groups.france,...groups.monde].filter(x=>!x._raw).map((x,i)=>({x,i,n:countFR(x)})).sort((a,b)=>b.n-a.n||a.i-b.i);
  if(candidates[0]?.n>0){lead=candidates[0].x;lead._fallbackLeadCount=candidates[0].n;}
 }
 if(lead&&!used.has(lead)){
  const same=picked.findIndex(x=>x._scope===lead._scope&&x._tone===lead._tone);
  const scope=picked.findIndex(x=>x._scope===lead._scope);
  const tone=picked.findIndex(x=>x._tone===lead._tone);
  const idx=[same,scope,tone,picked.length-1].find(i=>i>=0);
  if(picked.length<20)take(lead);else if(idx!==undefined){used.delete(picked[idx]);picked[idx]=lead;used.add(lead);}
 }
 const priority=activePriority(d),urgent=priority&&order.flatMap(k=>groups[k]).find(x=>x.id===priority.storyId&&!x._raw);
 if(urgent&&!used.has(urgent)){
  const idx=picked.findIndex(x=>x!==lead&&x._scope===urgent._scope&&x._tone===urgent._tone);
  const alternate=picked.findIndex(x=>x!==lead&&x._tone===urgent._tone);
  const replace=idx>=0?idx:alternate;
  if(picked.length<20)take(urgent);else if(replace>=0){used.delete(picked[replace]);picked[replace]=urgent;used.add(urgent);}
 }
 const ranked=[...picked].sort(compareImportance);
 const li=lead?ranked.indexOf(lead):-1;if(li>0)ranked.unshift(...ranked.splice(li,1));
 return ranked.concat(groups.local);
}
function translated(s){return state.lang!=='fr'&&s?.i18n?.[state.lang]||null;}
function sx(s){const tr=translated(s);return tr?{...s,...tr}:s;}
function sourceNames(s){return [...new Set((s.sources||[]).map(a=>a.name))].join(', ');}
function cover(s,withLocation=false){
 const im=s.image;if(!im||!imageLocation(im,im.url))return '';
 const full=im.fit==='contain'||im.kind==='graphic'||im.kind==='diagram'||/satellite|géographique|cartograph|\bmap\b|\bnasa\b/i.test(im.credit||'');const focus=Number.isFinite(im.focal)?Math.max(0,Math.min(100,im.focal)):50;
 return `<figure class="cover ${full?'cover-full-frame':'cover-photo'}"><div class="cover-media"><img data-cover="1" src="${esc(imageLocation(im,im.url))}" alt="" loading="lazy" referrerpolicy="no-referrer" style="object-position:50% ${focus}%">${withLocation?(window.LBI_ARTICLE_GEO?.markup(s,state.lang)||''):''}</div><figcaption>${withLocation?(window.LBI_ARTICLE_GEO?.labelMarkup(s,state.lang)||''):''}<details class="image-sources"><summary>${esc(t('s_sources'))}</summary>${im.kind==='graphic'?esc(({fr:'Illustration graphique générée par LBI, non documentaire.',en:'LBI-generated graphic illustration, not documentary.',es:'Ilustración gráfica generada por LBI, no documental.',de:'Von LBI erzeugte Grafik, kein Dokumentarfoto.',it:'Illustrazione grafica generata da LBI, non documentaria.',ar:'رسم توضيحي من إنتاج LBI، وليس صورة وثائقية.',zh:'LBI生成的示意图，并非纪实照片。'})[state.lang]||'Illustration LBI'):im.kind==='ai'?esc(t('ai_image_note')):(link(im.link,t(im.kind==='source'?'source_image':'s_image',{s:im.credit||''}),'micro')||esc(t(im.kind==='source'?'source_image':'s_image',{s:im.credit||''}))) }${withLocation?(window.LBI_ARTICLE_GEO?.sourceMarkup(s,state.lang)||''):''}</details></figcaption></figure>`;
}
function starBtn(id){const fav=state.saved?.[id];return `<button class="star" data-save="${esc(id)}" aria-pressed="${!!fav}" title="${esc(fav?t('unsave'):t('save'))}" aria-label="${esc(fav?t('unsave'):t('save'))}">${fav?'★':'☆'}</button>`;}
function topicArt(k){return window.LBI_ART&&k?window.LBI_ART.banner(k,t('tp_'+k)):'';}
function eventImg(e){
 const im=e&&e.image;
 if(im&&safeUrl(im.url))return `<figure class="cover"><img data-cover="1" src="${esc(safeUrl(im.url))}" alt="" loading="lazy" referrerpolicy="no-referrer"><figcaption>${link(im.link,t('event_img_credit',{s:im.credit||e.source||''}),'micro')}</figcaption></figure>`;
 return topicArt('culture');
}
function chartHtml(s,key='chart'){
 const c=s[key];if(!c||!Array.isArray(c.items)||!safeUrl(c.source?.link)||!c.source?.name)return '';
 const tr=state.lang!=='fr'&&s.i18n?.[state.lang]?.[key];
 const items=c.items.filter(it=>it&&typeof it.value==='number'&&Number.isFinite(it.value)&&it.label);
 if(!items.length||items.length!==c.items.length)return '';
 const labels=items.map((it,i)=>tr?.labels?.[i]??it.label);
 const red='#ff4855',hi=Number.isInteger(c.highlightIndex)&&c.highlightIndex>=0&&c.highlightIndex<items.length?c.highlightIndex:-1;
 const barClass=i=>i===hi?' class="chart-highlight"':'';
 const title=tr?.title||c.title||'',unit=tr?.unit??c.unit??'',isPercent=c.unit==='%';
 const val=it=>num(it.value,Number.isInteger(it.value)?0:2)+(unit?' '+unit:'');
 const legend=items.map((it,i)=>'<li><span>'+esc(labels[i])+'</span><strong>'+esc(val(it))+'</strong></li>').join('');
 let visual='';

 if(c.type==='line'&&items.length>=2&&items.every(it=>it.value>=0)){
  const top=25,bottom=179,left=49,right=340,upper=Math.max(.5,Math.ceil(Math.max(...items.map(it=>it.value))*2)/2);
  const x=i=>left+(right-left)*i/(items.length-1),y=v=>bottom-(bottom-top)*v/upper;
  const gold='#D6BD82',bg='#101210';
  const ticks=Array.from({length:6},(_,i)=>upper*i/5);
  const grid=ticks.map(v=>'<line x1="'+left+'" y1="'+y(v).toFixed(2)+'" x2="'+right+'" y2="'+y(v).toFixed(2)+'" stroke="'+gold+'" stroke-opacity="'+(v===0?'.58':'.19')+'"/><text x="43" y="'+(y(v)+4).toFixed(2)+'" font-size="12" text-anchor="end" fill="'+gold+'">'+esc(num(v,Number.isInteger(v)?0:1))+'</text>').join('');
  const points=items.map((it,i)=>x(i).toFixed(2)+','+y(it.value).toFixed(2)).join(' ');
  const dots=items.map((it,i)=>'<circle cx="'+x(i).toFixed(2)+'" cy="'+y(it.value).toFixed(2)+'" r="'+(i===items.length-1?5:2.6)+'" fill="'+(i===items.length-1?red:gold)+'"><title>'+esc(labels[i]+': '+val(it))+'</title></circle>').join('');
  const idxs=[...new Set([0,Math.round((items.length-1)/3),Math.round(2*(items.length-1)/3),items.length-1])];
  const dates=idxs.map(i=>'<text x="'+x(i).toFixed(2)+'" y="200" text-anchor="'+(i===0?'start':i===items.length-1?'end':'middle')+'" font-size="12" fill="'+gold+'">'+esc(labels[i].split('–')[0])+'</text>').join('');
  const last=items[items.length-1];
  const valueLabel=(last.value>0?'+':'')+val(last);
  const detailsLabel=({fr:'Voir les valeurs par décennie',en:'View the values by decade',es:'Ver valores por década',de:'Werte je Jahrzehnt anzeigen',it:'Vedi i valori per decennio',ar:'عرض القيم لكل عقد',zh:'查看各十年数据'})[state.lang]||'Values';
  visual='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 218" style="display:block;width:100%;height:auto;margin:8px 0;border-radius:8px" role="img" aria-label="'+esc(title+' · '+labels[labels.length-1]+' : '+valueLabel)+'"><rect width="360" height="218" rx="8" fill="'+bg+'"/><text x="12" y="15" font-size="12" fill="'+gold+'">'+esc(unit)+'</text>'+grid+'<polyline points="'+points+'" stroke="'+gold+'" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'+dots+dates+'<text x="337" y="'+Math.max(14,y(last.value)-10).toFixed(2)+'" font-size="14" font-weight="700" fill="'+red+'" text-anchor="end">'+esc(valueLabel)+'</text></svg><details><summary>'+esc(detailsLabel)+'</summary><ul class="chart-legend">'+legend+'</ul></details>';
 }
 else if(items.length===1&&c.type==='stat')visual='<div class="chart-stat"><strong>'+esc(val(items[0]))+'</strong><span>'+esc(labels[0])+'</span></div>';
 else if(items.length>=2){
  const sum=items.reduce((a,x)=>a+x.value,0), max=Math.max(...items.map(x=>x.value))||1;
  if(c.type==='pie'&&sum>0&&items.every(x=>x.value>=0)&&(!isPercent||Math.abs(sum-100)<1e-8)){
   const palette=['#C9AE75','#D1D3D5','#6E7073','#887044','#9D9EA0','#E4D6B6','#404245','#AEA17F'];let from=0;
   const segments=items.map((it,i)=>{const end=from+it.value/sum*100;const part=(i===hi?red:palette[i%palette.length])+' '+from+'% '+end+'%';from=end;return part;});
   visual='<div class="chart-pie-layout"><div class="chart-pie" aria-hidden="true" style="background:conic-gradient('+segments.join(',')+')"></div><ul class="chart-legend">'+items.map((it,i)=>'<li><span><i style="background:'+(i===hi?red:palette[i%palette.length])+'"></i>'+esc(labels[i])+'</span><strong>'+esc(val(it))+'</strong></li>').join('')+'</ul></div>';
  }else if(items.every(it=>it.value>=0)){
   if(isPercent&&max<=100)visual='<ul class="chart-bars">'+items.map((it,i)=>'<li'+barClass(i)+'><div><span>'+esc(labels[i])+'</span><strong>'+esc(val(it))+'</strong></div><div class="chart-track" aria-hidden="true"><div style="width:'+(it.value).toFixed(2)+'%"></div></div></li>').join('')+'</ul>';
   else if(items.length<=4)visual='<ul class="chart-columns" style="--count:'+items.length+'">'+items.map((it,i)=>'<li'+barClass(i)+'><div class="chart-column-plot"><div class="chart-column-fill" style="--h:'+(it.value/max*100).toFixed(2)+'%"><strong>'+esc(num(it.value,Number.isInteger(it.value)?0:2))+'</strong></div></div><span>'+esc(labels[i])+'</span></li>').join('')+'</ul>'+(unit?'<p class="micro chart-unit">'+esc(unit)+'</p>':'');
   else visual='<ul class="chart-bars">'+items.map((it,i)=>'<li'+barClass(i)+'><div><span>'+esc(labels[i])+'</span><strong>'+esc(val(it))+'</strong></div><div class="chart-track" aria-hidden="true"><div style="width:'+(it.value/max*100).toFixed(2)+'%"></div></div></li>').join('')+'</ul>';
  }
  else {
   // Variations signées : échelle commune et zéro au centre, signes visibles sans dépendre de la couleur.
   const maxAbs=Math.max(...items.map(x=>Math.abs(x.value)))||1;
   const signed=it=>(it.value>0?'＋':'')+val(it);
   visual='<ul class="chart-bars chart-diverging">'+items.map((it,i)=>{
    const width=Math.abs(it.value)/maxAbs*50,left=it.value<0?50-width:50;
    return '<li'+barClass(i)+'><div><span>'+esc(labels[i])+'</span><strong>'+esc(signed(it))+'</strong></div><div class="chart-signed-track" aria-hidden="true"><div class="'+(it.value<0?'negative':'positive')+'" style="left:'+left.toFixed(5)+'%;width:'+width.toFixed(5)+'%"></div></div></li>';
   }).join('')+'</ul><div class="chart-signed-scale" aria-hidden="true"><span>'+esc(num(-maxAbs,Number.isInteger(maxAbs)?0:2))+'</span><span>0</span><span>＋'+esc(num(maxAbs,Number.isInteger(maxAbs)?0:2))+'</span></div>';
  }
 }
 return visual?'<figure class="chart"><figcaption><strong>'+esc(title)+'</strong></figcaption>'+visual+'<div class="micro">'+link(c.source.link,t('chart_src',{s:c.source.name}))+'</div></figure>':'';
}
function diagramHtml(s){
 const d=s.diagram, tr=state.lang!=='fr'&&s.i18n?.[state.lang]?.diagram;
 if(!d||!Array.isArray(d.steps)||d.steps.length<2||!safeUrl(d.source?.link)||!d.source?.name)return '';
 const steps=tr?.steps||d.steps;
 if(!steps.every(x=>typeof x==='string'&&x.trim()))return '';
 return '<figure class="chart"><figcaption><strong>'+esc(tr?.title||d.title)+'</strong></figcaption><ol class="diagram-steps">'+steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><div class="micro">'+link(d.source.link,t('chart_src',{s:d.source.name}))+'</div></figure>';
}
function contextHtml(c){
 if(!c)return '';
 const sentences=Array.isArray(c)?c:typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter(LOC(),{granularity:'sentence'}).segment(String(c)),x=>x.segment.trim()):String(c).match(/[^.!?]+[.!?]?/g)||[String(c)];
 return '<div class="context-box"><h4>'+t('s_context')+'</h4><div class="context-sentences">'+sentences.filter(x=>String(x).trim()).map(x=>'<p>'+esc(x)+'</p>').join('')+'</div></div>';
}
function stakeHtml(stake){
 const list=(Array.isArray(stake)?stake:[stake]).filter(x=>typeof x==='string'&&x.trim()).slice(0,3);
 if(!list.length)return '';
 return '<aside class="stake-box"><h4>'+t(list.length>1?'stakes_title':'s_stakes')+'</h4><ol class="stake-list">'+list.map(x=>'<li><strong>'+esc(x)+'</strong></li>').join('')+'</ol></aside>';
}
function readingAid(s,x){
 const context=Array.isArray(x.context)?x.context[0]:String(x.context||'').trim();
 const first=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter(LOC(),{granularity:'sentence'}).segment(String(context||'')))[0]?.segment:context;
 const stakes=x.stakes||s.stakes||x.stake||s.stake, main=Array.isArray(stakes)?stakes[0]:stakes;
 const rows=[[t('s_context'),first],[t('s_summary'),x.plain||x.summary],[t('s_stakes'),main]].filter(row=>row[1]);
 if(rows.length<2)return '';
 return '<figure class="chart reading-aid"><ol>'+rows.map(row=>'<li><strong>'+esc(row[0])+'</strong><span>'+esc(row[1])+'</span></li>').join('')+'</ol></figure>';
}
function scopeName(scope,story){return scope==='local'&&story?.localArea?t('local_'+story.localArea.level)+' · '+story.localArea.name:scope==='local'?t('feed_local'):scope==='france'?t('france'):t('world');}
function countryName(c){try{return new Intl.DisplayNames([LOC()],{type:'region'}).of(String(c).toUpperCase())||c;}catch(_){return c;}}
function diversityLine(s){
 const src=(s.sources||[]).filter(a=>a&&a.name);if(!src.some(a=>a.country))return '';
 const m=new Set(src.map(a=>a.name)).size,c=new Set(src.map(a=>a.country).filter(Boolean)).size,l=new Set(src.map(a=>a.lang).filter(Boolean)).size;
 return `<p class="micro diversity">${esc(t('div_line',{m,c,l}))}</p>`;
}
function leadHtml(s){
 const l=data?.lead;if(!l||l.storyId!==s.id){return s._fallbackLeadCount?'<div class="lead-coverage"><span class="eyebrow">'+esc(t('lead_provisional',{c:s._fallbackLeadCount}))+'</span></div>':'';}
 const c=l.coverage;if(!Number.isInteger(c?.count)||!Number.isInteger(c?.total)||c.count<=0||c.total<c.count)return '';
 return '<div class="lead-coverage"><span class="eyebrow">'+t(l.tied?'lead_tied':'lead_coverage',{c:c.count,n:c.total})+'</span>'+(c.majority&&c.count>c.total/2?'<span class="micro">'+t('lead_majority')+'</span>':'')+'</div>';
}
const PORTRAIT_COPY={
 fr:['Les protagonistes','Un jour, un portrait','Une personnalité dans l’actualité','Parcours et fonctions','Partis et affiliations','Positions et orientations','Pourquoi aujourd’hui ?','Portrait en préparation','Sources et crédits','Découvrir le portrait','Repères'],
 en:['Key people and organisations','A portrait a day','A person in the news','Career and public roles','Parties and affiliations','Positions and policy orientations','Why today?','Portrait in preparation','Sources and credits','Discover the portrait','Key facts'],
 es:['Los protagonistas','Un retrato al día','Una personalidad de actualidad','Trayectoria y funciones','Partidos y afiliaciones','Posiciones y orientaciones','¿Por qué hoy?','Retrato en preparación','Fuentes y créditos','Descubrir el retrato','Datos clave'],
 de:['Die Beteiligten','Ein Porträt am Tag','Eine Person in den Nachrichten','Werdegang und Ämter','Parteien und Zugehörigkeiten','Positionen und Ausrichtungen','Warum heute?','Porträt in Vorbereitung','Quellen und Bildnachweise','Porträt entdecken','Eckpunkte'],
 it:['I protagonisti','Un ritratto al giorno','Una personalità di attualità','Percorso e incarichi','Partiti e appartenenze','Posizioni e orientamenti','Perché oggi?','Ritratto in preparazione','Fonti e crediti','Scopri il ritratto','Punti chiave'],
 ar:['الأشخاص والجهات المعنية','شخصية كل يوم','شخصية في الأخبار','المسار والمناصب','الأحزاب والانتماءات','المواقف والتوجهات','لماذا اليوم؟','الملف قيد الإعداد','المصادر وحقوق الصورة','اكتشف الشخصية','محطات رئيسية'],
 zh:['主要人物与机构','每日一人','新闻人物','经历与职务','政党与所属组织','立场与政策取向','为何今日关注？','人物介绍正在准备','来源及图片署名','了解人物','要点']
};
const portraitCopy=i=>(PORTRAIT_COPY[state.lang]||PORTRAIT_COPY.fr)[i];
D.nav_portrait=Object.values(PORTRAIT_COPY).slice(0,3).map(x=>x[1]);
EXTRA_I18N.nav_portrait=['de','it','ar','zh'].map(l=>PORTRAIT_COPY[l][1]);
function actorCards(s){
 const list=Array.isArray(s.actors)?s.actors.filter(a=>a&&a.name&&a.role).slice(0,6):[];
 if(!list.length)return '';
 const translatedRoles=s.i18n?.[state.lang]?.actorRoles,translatedParties=s.i18n?.[state.lang]?.actorParties;
 const card=(a,i)=>{const tr=a.i18n?.[state.lang],name=tr?.name||a.name,role=tr?.role||translatedRoles?.[i]||a.role,party=tr?.party||translatedParties?.[i]||a.party;
  const im=a.image,u=im&&safeUrl(im.url),target=im&&(safeUrl(im.link)||u);
  return `<figure class="actor-card${u?'':' actor-no-photo'}">${u?`<a class="actor-photo" href="${esc(target)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t('image_enlarge',{n:name}))}"><img src="${esc(u)}" loading="lazy" decoding="async" alt="${esc(name)}" referrerpolicy="no-referrer"></a>`:''}<figcaption><strong>${esc(name)}</strong><span>${esc(role)}</span>${party?`<small class="actor-party">${esc(party)}</small>`:''}</figcaption></figure>`;
 };
 return `<section class="actor-panel"><h4>${esc(portraitCopy(0))}</h4><div class="actor-grid">${list.map(card).join('')}</div><details class="source-disclosure actor-sources"><summary>${esc(t('s_sources'))}</summary><ul>${list.map(a=>`<li>${link(a.sourceUrl,a.name)||esc(a.name)}${a.image?' · '+(link(a.image.link,a.image.credit||a.name)||esc(a.image.credit))+' · '+(link(a.image.licenseUrl,a.image.license)||esc(a.image.license)):''}${a.partySource&&a.party?' · '+link(a.partySource,a.party):''}</li>`).join('')}</ul></details></section>`;
}
function portraitList(label,value){const arr=Array.isArray(value)?value.filter(Boolean):typeof value==='string'&&value.trim()?[value]:[];return arr.length?`<section class="portrait-block"><h3>${esc(label)}</h3><ul>${arr.map(x=>`<li>${esc(typeof x==='string'?x:[x.date,x.text||x.role||x.position].filter(Boolean).join(' · '))}</li>`).join('')}</ul></section>`:'';}
function portraitDayPage(embedded=false){
 const p=data?.portraitDay,v=p&&(state.lang==='fr'?p:{...p,...p.i18n?.[state.lang]});
 if(!p||p.date!==data?.date||!p.name)return `${embedded?'':`<button class="mbtn ghost" data-tab="journal">← ${t('nav_journal')}</button>${header(portraitCopy(1),portraitCopy(2))}`}${infoEmpty(portraitCopy(7))}`;
 const image=p.image,u=image&&safeUrl(image.url),target=image&&(safeUrl(image.link)||u),name=v.name||p.name;
 const sources=Array.isArray(p.sources)?p.sources:p.sourceUrl?[{name:p.source||p.name,url:p.sourceUrl}]:[];
 const intro=Array.isArray(v.timeline)&&v.timeline.length?v.summary:(v.lines||v.context||v.summary);
 return `${embedded?'':`<button class="mbtn ghost" data-tab="journal">← ${t('nav_journal')}</button>${header(portraitCopy(1),portraitCopy(2))}`}
 <article class="daily-portrait story"><div class="portrait-hero">${u?`<figure><a href="${esc(target)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t('image_enlarge',{n:name}))}"><img src="${esc(u)}" alt="${esc(name)}" referrerpolicy="no-referrer"></a><figcaption>${esc(name)}<span>${esc(v.role||p.role||'')}</span></figcaption></figure>`:''}<div><span class="eyebrow">${esc(fmtDate(p.date))}</span><h2>${esc(name)}</h2><p class="portrait-role">${esc(v.role||p.role||'')}</p>${v.title&&v.title!==name?`<h3>${esc(v.title)}</h3>`:''}${Array.isArray(intro)?intro.map(x=>`<p>${esc(x)}</p>`).join(''):intro?contextHtml(intro):''}</div></div>
 ${portraitList(portraitCopy(3),v.timeline||v.career)}${portraitList(portraitCopy(4),v.affiliations||v.parties||v.party)}${portraitList(portraitCopy(5),v.positions||v.orientations)}
 ${v.context||v.relation||v.whyToday||v.summary||v.description?`<aside class="stake-box"><h4>${esc(portraitCopy(6))}</h4><p>${esc(v.context||v.relation||v.whyToday||v.summary||v.description)}</p></aside>`:''}
 <details class="source-disclosure"><summary>${esc(portraitCopy(8))}</summary><ul>${sources.map(a=>`<li>${link(a.url||a.link,a.name||a.title||a.label||a.url)||esc(a.name||a.title||'')}</li>`).join('')}${image?`<li>${link(image.link,image.credit||name)} · ${link(image.licenseUrl,image.license)||esc(image.license)}</li>`:''}</ul></details></article>`;
}
const BACKGROUND_COPY={fr:'Repères pour comprendre',en:'Background to understand',es:'Claves para comprender',de:'Hintergrund zum Verständnis',it:'Contesto per capire',ar:'محطات لفهم الخبر',zh:'理解新闻的背景'};
function backgroundHtml(s){const arr=Array.isArray(s.background)?s.background:[];if(!arr.length)return '';const texts=s.i18n?.[state.lang]?.backgroundTexts;
return `<section class="background-panel"><h4>${esc(BACKGROUND_COPY[state.lang]||BACKGROUND_COPY.fr)}</h4><ol>${arr.map((a,i)=>`<li><strong>${esc(a.year||'')}</strong><span>${esc(texts?.[i]||a.text)}</span></li>`).join('')}</ol><details class="source-disclosure"><summary>${esc(t('s_sources'))}</summary><ul>${arr.map(a=>`<li>${link(a.source?.link,a.source?.name||a.year||'Source')}</li>`).join('')}</ul></details></section>`;}
function storyCard(s,total){
 const x=sx(s), miss=state.lang!=='fr'&&!translated(s), rtl=state.lang==='ar';
 const visual=cover(s,true)||('<div class="article-art-fallback">'+(topicArt(s.topic)||topicArt('international')||'')+(window.LBI_ARTICLE_GEO?.markup(s,state.lang)||'')+'</div>'+(window.LBI_ARTICLE_GEO?.labelMarkup(s,state.lang)||''));
 const previous=`<button type="button" class="photo-page photo-prev" data-feed="-1" aria-label="${esc(t('feed_prev'))}" ${feedIndex===0?'disabled':''}><span aria-hidden="true">${rtl?'›':'‹'}</span></button>`;
 const following=`<button type="button" class="photo-page photo-next" data-feed="1" aria-label="${esc(t('feed_next_short'))}" ${feedIndex+1===total?'disabled':''}><span aria-hidden="true">${rtl?'‹':'›'}</span></button>`;
 const carousel=`<div class="story-visual-carousel">${visual}${previous}${following}</div>`;
 return `<article class="story" id="current-story" tabindex="-1" data-topic-color="${esc(s.topic||'general')}">${starBtn(s.id)}${carousel}<span class="eyebrow">${esc(scopeName(s._scope||s.scope,s))}${s.topic&&D['tp_'+s.topic]?' · '+esc(t('tp_'+s.topic)):''}</span><h3 tabindex="-1">${esc(x.title)}</h3>${s.sources?.[0]?.publishedAt?`<p class="micro">${esc(t('local_published'))} ${esc(fmtDate(String(s.sources[0].publishedAt).slice(0,10)))}</p>`:''}
 ${actorCards(s)}
 ${contextHtml(x.context)}
 ${backgroundHtml(s)}
 ${x.plain?`<div class="plain"><strong>${t('s_plain')}</strong> ${esc(String(x.plain).replace(/^(?:EN CLAIR|IN BRIEF|IN CLEAR|EN CLARO)\s*:\s*/i,''))}</div>`: ''}
 ${chartHtml(s)}
 <h4>${t('s_summary')}</h4><p>${esc(x.summary||x.plain)}</p>
 ${chartHtml(s,'detailChart')||diagramHtml(s)||(s.summaryImage&&cover({image:s.summaryImage}))||''}
 ${stakeHtml(x.stakes||s.stakes||x.stake||s.stake)}
 <details class="source-disclosure"><summary>${t('sources_show')}</summary><ul class="srclist">${(s.sources||[]).map(a=>`<li>${link(a.link,a.name+' — '+a.title,'srclink')}<span class="micro"> · ${esc(fmtDatetime(a.publishedAt))}${a.country?' · '+esc(countryName(a.country)):''}${a.lang&&a.lang!==state.lang?' · '+esc(String(a.lang).toUpperCase()):''}</span></li>`).join('')}</ul>${diversityLine(s)}
  ${(s.sources||[]).length<2?`<p class="micro">${t('s_single')}</p>`:''}</details>${miss?`<p class="micro">${t('s_notrans')}</p>`:''}</article>`;
}
function mediaCard(article){
 if(!article||!article.title||!safeUrl(article.link)||!article.source||!article.publishedAt)return '';
 return `<article class="article">${starBtn(article.id)}<div class="micro">${esc(article.source)} · ${esc(fmtDatetime(article.publishedAt))}</div><h3>${link(article.link,article.title,'article-headline')}</h3><div class="micro">${t('raw_from')} · ${link(article.link,t('raw_orig'))}</div></article>`;
}

function ageHours(){const x=parseISO(data&&(data.storiesAt||data.generatedAt));return x?(Date.now()-x.getTime())/36e5:999;}
function isStale(){return !!data&&(!!state.selectedDate||!isCurrent()||ageHours()>36);}
function banner(){
 const bar=$('info-banner'), chip=$('edition-chip');
 bar.className='alert slim';
 if(!data){chip.hidden=false;chip.className='date-chip';chip.textContent=t('no_edition');bar.hidden=false;bar.innerHTML=t('no_edition_b');return;}
 const stale=isStale();
 chip.hidden=!stale;
 chip.className='date-chip'+(stale?' chip-warn':'');
 chip.textContent=stale?(state.selectedDate?t('archived_chip'):t('previous_edition'))+' · '+fmtDate(data.date):t('edition_of',{d:fmtDate(data.date)});
 if(stale){bar.hidden=!state.selectedDate;bar.innerHTML=state.selectedDate?'<p>'+esc(t('archived_chip'))+' · '+esc(fmtDate(data.date))+'</p><button class="mbtn ghost" data-archive-latest="1">'+esc(t('archive_back'))+'</button>':'';return;}
 bar.hidden=false;
 const st=storiesOf(data);
 if(networkFailure)bar.innerHTML=t('offline',{d:esc(fmtDate(data.date))});
 else if(st){bar.hidden=true;bar.innerHTML='';}
 else bar.innerHTML=t('banner_raw');
}
function staleNote(){return isStale()?`<div class="alert stale-note" role="note">${t('stale_note',{d:esc(fmtDate(data.date))})}</div>`:'';}
function footer(){return `<footer><strong>${t('charter_h')}</strong><br>${esc(t('charter'))}</footer>`;}
function infoEmpty(what,detail=''){return `<div class="empty"><strong>${esc(what)}</strong>${detail?'<br>'+esc(detail):''}</div>`;}
function header(title,kicker){return `<div class="kicker-row"><span class="eyebrow">${esc(kicker)}</span></div><h2 class="section-title">${esc(title)}</h2>`;}

function interests(){return state.profile&&Array.isArray(state.profile.interests)?state.profile.interests:[];}
function isMine(s){const i=interests();return i.length>0&&i.includes(s.topic);}
function heroStory(st){const all=[...(st.france||[]),...(st.monde||[])];return (interests().length&&all.find(isMine))||(st.france||[])[0]||(st.monde||[])[0];}
function prefFirst(list){return [...list.filter(isMine),...list.filter(s=>!isMine(s))];}
function greeting(){const n=state.profile&&state.profile.name;return n?`<p class="micro greeting">${esc(t('hello',{n}))}</p>`:'';}
function headline(){
 if(!data)return `<section class="hero"><span class="eyebrow">${t('hero_eyebrow')}</span><h2>${t('hero_none_h')}</h2><p class="intro">${t('hero_none_p')}</p></section>`;
 const st=storiesOf(data);
 if(st){
  const s=heroStory(st),x=sx(s);
  return `<section class="hero"><span class="eyebrow">${t('hero_eyebrow')}</span><h2>${esc(x.title)}</h2>${cover(s)||topicArt(s.topic)}<p class="intro">${esc(x.summary)}</p><div class="micro">${esc(t('sources_lbl',{s:sourceNames(s)}))}</div><p><button class="mbtn" data-tab="journal">${t('hero_more')}</button></p></section>`;
 }
 const item=data.news?.france?.[0]||data.news?.monde?.[0];
 return `<section class="hero"><span class="eyebrow">${t('raw_hero')}</span>${item?`<h2>${link(item.link,item.title)}</h2><div class="micro">${esc(item.source)} · ${esc(fmtDatetime(item.publishedAt))}</div>${link(item.link,t('read_source'),'mbtn')}`:`<h2>${t('hero_none_h')}</h2><p class="intro">${t('hero_none_p')}</p>`}</section>`;
}

function weatherCode(c){c=Number(c);if(c===0)return t('w0');if(c<=3)return t('w3');if(c<=48)return t('w48');if(c<=57)return t('w57');if(c<=67)return t('w67');if(c<=77)return t('w77');if(c<=82)return t('w82');if(c>=95)return t('w95');return t('wx');}
function hm(iso){return /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(iso||'')?iso.slice(11,16):t('na');}
function num(value,digits){return Number.isFinite(Number(value))&&value!==null&&value!==''?Number(value).toLocaleString(LOC(),{minimumFractionDigits:digits,maximumFractionDigits:digits}):'—';}
function weatherCard(full=false){
 const m=data?.meteo;
 if(!m?.ok)return infoEmpty(t('w_na'),t('w_na_d',{p:place().name}));
 const sub=`<p class="micro">${esc(t('w_for',{d:fmtDate(m.validForDate||data.date)}))} · ${link(m.sourceUrl,m.source||'Open-Meteo')} · ${esc(t('consulted',{t:fmtDatetime(m.fetchedAt)}))}</p>`;
 return `<div><div class="eyebrow">${esc(m.city||place().name)}</div><div class="metric">${num(m.tmin,0)}° / ${num(m.tmax,0)}°C</div><p>${esc(weatherCode(m.code))} · ${esc(t('w_rain',{p:num(m.pluiePct,0)}))}</p>${full?`<p>${esc(t('w_wind',{v:num(m.vent,0),g:num(m.rafales,0)}))}</p><p>${esc(t('w_sun',{a:hm(m.lever),b:hm(m.coucher)}))}</p>`:''}${sub}</div>`;
}
function fuelCard(full=false){
 const f=data?.carburants;
 if(!f?.ok){const R=window.LBI_PLACE?window.LBI_PLACE.RADIUS_KM:30;return infoEmpty(t('f_na'),f?.reason==='hors-france'||place().country!=='FR'?t('f_foreign'):f?.reason==='aucun-prix'?t('f_none',{r:R,p:place().name}):t('f_down'));}
 const keys=['Gazole','SP95-E10','SP95','SP98','E85','GPL'];
 const entries=keys.map(x=>f.best?.[x]).filter(Boolean);
 return `<div><p class="micro">${esc(t('f_scope',{r:f.radiusKm||30,p:place().name}))}</p><div class="fuel-scroll"><table><thead><tr><th>${t('th_fuel')}</th><th>${t('th_station')}</th><th>${t('th_price')}</th><th>${t('th_date')}</th></tr></thead><tbody>${(full?(f.prices||[]):entries).map(e=>`<tr><td>${esc(e.carburant)}</td><td>${esc(e.commune)}<div class="micro">${esc(e.adresse)}</div></td><td class="price">${num(e.prix,3)} €</td><td>${esc(fmtDatetime(e.releve))}</td></tr>`).join('')}</tbody></table></div><div class="micro fuel-note">${esc(t('f_note',{n:f.stationsVerifiees,s:f.source||'',t:fmtDatetime(f.fetchedAt),x:full?t('f_top'):t('f_best')}))} ${link(f.sourceUrl,f.source||'')}</div></div>`;
}
function placeBar(){
 const p=place();
 const mode=t(p.mode==='gps'?'m_gps':p.mode==='manual'?'m_manual':'m_default');
 return `<div class="placebar"><div class="placeline"><span>📍 ${esc(t('around',{n:p.name}))} <span class="micro">(${esc(mode)})</span></span><button type="button" class="mbtn" data-geo="1"${placeUi.busy?' disabled':''}>${placeUi.busy?t('searching'):t('geo_btn')}</button></div><form id="city-form" class="cityform"><label class="sr-only" for="city-q">${t('city_lbl')}</label><input type="search" id="city-q" placeholder="${esc(t('city_ph'))}" autocomplete="off"><button type="submit" class="mbtn ghost">${t('city_btn')}</button></form>${placeUi.results.length?`<div class="cityresults">${placeUi.results.map((r,i)=>`<button type="button" class="link" data-pick="${i}">${esc(r.name)}${r.label?' · '+esc(r.label):''}</button>`).join('')}</div>`:''}${placeUi.msg?`<p class="micro">${esc(placeUi.msg)}</p>`:''}<p class="micro">${t('privacy')}</p></div>`;
}

function home(){return journal();}
function feedSummary(items){
 const c=(k,v)=>items.filter(x=>x[k]===v).length;
 return t('feed_counts',{p:c('_tone','positive'),n:c('_tone','negative'),u:c('_tone','neutral')+c('_tone','unknown'),f:c('_scope','france'),w:c('_scope','monde'),l:c('_scope','local')});
}
function frontPage(){
 const f=sx(data?.feast);
 return `<section class="edition-cover"><div class="cover-feast"><strong>${t('feast_title')}</strong><span>${f?.name?esc(f.name):esc(t('feast_unknown'))}</span>${f?link(f.sourceUrl,f.source,'micro'):''}</div></section>`;
}
function feedbackSection(){
 return `<section class="subsection feedback"><h2 class="section-heading">${t('feedback_title')}</h2><p class="micro">${t('feedback_pending')}</p></section>`;
}
function qqoqcp(a){
 const fields=['who','what','where','when','how','why'];
 const available=fields.filter(k=>a?.[k]);
 return available.length?`<dl class="artwork-details">${available.map(k=>`<div><dt>${t('art_'+k)}</dt><dd>${esc(a[k])}</dd></div>`).join('')}</dl>`:'';
}
function localJump(feed){const p=place(),n=feed.filter(s=>s._scope==='local').length;if(!data)return '';
 return '<section class="local-jump"><div><strong>'+esc(t('local_near',{n:p.communeName||p.name}))+'</strong><span class="micro">'+esc(n?t('local_count',{n}):t('local_none'))+'</span></div>'+(n?'<button class="mbtn ghost" data-local-jump="1">'+esc(t('local_go'))+' →</button>':'<button class="mbtn ghost" data-tab="settings">'+esc(t('local_pref'))+'</button>')+'</section>';}
function journal(){
 const feed=editionFeed(data),p=place(),key=(data?.date||'')+'|'+[p.region,p.department,p.communeCode,p.name].join('|');
 if(key!==feedKey){feedIndex=0;feedKey=key;}
 feedIndex=Math.max(0,Math.min(feedIndex,feed.length-1));
 const item=feed[feedIndex], next=feed[feedIndex+1];
 const pager=item?(item._raw?`<div class="news-pager"><button class="mbtn ghost" data-feed="-1" ${feedIndex===0?'disabled':''}>${t('feed_prev')}</button><span class="micro" aria-live="polite">${t('feed_progress',{i:feedIndex+1,n:feed.length})}</span><button class="mbtn ghost" data-feed="1" ${feedIndex+1===feed.length?'disabled':''}>${t('feed_next_short')}</button></div>`:`<div class="news-progress"><button type="button" class="mobile-page-link" data-feed="-1" ${feedIndex===0?'disabled':''}>${esc(t('feed_prev').replace(/[‹›←→]/g,'').trim())}</button><span aria-live="polite">${t('feed_progress',{i:feedIndex+1,n:feed.length})}</span><button type="button" class="mobile-page-link" data-feed="1" ${feedIndex+1===feed.length?'disabled':''}>${esc(t('feed_next_short').replace(/[‹›←→]/g,'').trim())}</button></div>`):'';
 const preview=next?`<button type="button" class="news-next" data-feed="1"><span class="eyebrow">${t('feed_next')} · ${esc(scopeName(next._scope,next))}</span><strong>${esc(sx(next).title)}</strong><span aria-hidden="true">→</span></button>`:(item?`<p class="micro">${t('feed_end')}</p>`:'');
 return `${greeting()}${frontPage()}${header(t('nav_journal'),t('journal_k'))}
 ${localJump(feed)}
 ${feed.length?`${pager}${item._raw?`<p class="micro">${t('raw_intro')}</p><div id="current-story" tabindex="-1">${mediaCard(item)}</div>`:storyCard(item,feed.length)}${preview}` : infoEmpty(t('empty_news'),t('empty_news_d'))}
 <section class="subsection culture-callout"><h2 class="section-heading">${t('culture_view')}</h2><button class="mbtn ghost" data-tab="culture">${t('feed_culture')} →</button> <button class="mbtn ghost" data-tab="culture" data-culture-start="portrait">${esc(portraitCopy(9))} →</button></section>
 ${feedbackSection()}`;
}
const SONG_PLAY_COPY={
 fr:['Écouter la chanson','Trouver une version à écouter'],
 en:['Listen to the song','Find a recording'],
 es:['Escuchar la canción','Buscar una versión'],
 de:['Lied anhören','Eine Aufnahme finden'],
 it:['Ascolta la canzone','Trova una registrazione'],
 ar:['استمع إلى الأغنية','ابحث عن تسجيل'],
 zh:['收听歌曲','查找录音版本']
};
const SONG_TEXT_COPY={"fr":["Paroles","Texte original en scots","Traduction française originale de LBI","Domaine public · édition vérifiée","Le texte intégral et sa traduction ne sont pas publiés lorsque les droits ne le permettent pas. Le sens de la chanson est expliqué ci-dessus."],"en":["Lyrics","Original Scots text","LBI's original French translation","Public domain · verified edition","Full lyrics and translation are not published when rights do not permit them. The meaning of the song is explained above."],"es":["Letra","Texto original en escocés","Traducción francesa original de LBI","Dominio público · edición verificada","No se publica la letra íntegra ni su traducción cuando los derechos no lo permiten. El sentido de la canción se explica arriba."],"de":["Liedtext","Originaltext auf Scots","Eigene französische Übersetzung von LBI","Gemeinfrei · geprüfte Ausgabe","Der vollständige Text und die Übersetzung werden nicht veröffentlicht, wenn die Rechte das nicht erlauben. Die Bedeutung des Liedes wird oben erklärt."],"it":["Testo della canzone","Testo originale in scots","Traduzione francese originale di LBI","Pubblico dominio · edizione verificata","Il testo integrale e la traduzione non vengono pubblicati se i diritti non lo consentono. Il significato della canzone è spiegato sopra."],"ar":["كلمات الأغنية","النص الأصلي باللغة الاسكتلندية","ترجمة فرنسية أصلية من LBI","الملك العام · طبعة موثّقة","لا تُنشر الكلمات الكاملة أو ترجمتها إذا لم تسمح الحقوق بذلك. شُرح معنى الأغنية أعلاه."],"zh":["歌词","苏格兰语原文","LBI原创法语译文","公有领域 · 已核实版本","若版权不允许，则不公布完整歌词或译文。上文已介绍歌曲含义。"]};
function songLyricsHtml(a){
 const w=SONG_TEXT_COPY[state.lang]||SONG_TEXT_COPY.fr, p=a?.lyrics;
 if(!p||p.status!=='public-domain'||p.verification!=='editorial'||p.id!=='burns-auld-lang-syne-1843'||p.editionYear!==1843||p.sourceUrl!=='https://en.wikisource.org/wiki/The_Book_of_Scottish_Song/Auld_Lang_Syne_2'||p.rightsUrl!=='https://en.wikisource.org/wiki/File:The_Book_of_Scottish_Song.djvu?page=5'||String(a.title||'').trim().toLowerCase()!=='auld lang syne'||typeof p.original!=='string'||typeof p.translations?.fr!=='string')return '<p class="micro">'+esc(w[4])+'</p>';
 const lines=s=>esc(s).replace(/\n/g,'<br>');
 return '<section class="song-lyrics" aria-label="'+esc(w[0])+'"><h4>'+esc(w[0])+'</h4><details open><summary>'+esc(w[1])+'</summary><p lang="sco" dir="ltr">'+lines(p.original)+'</p></details><details open><summary>'+esc(w[2])+'</summary><p lang="fr" dir="ltr">'+lines(p.translations.fr)+'</p></details><p class="micro">'+esc(w[3])+' · '+esc(p.edition)+' · '+link(p.sourceUrl,t('s_sources'))+' · '+link(p.rightsUrl,'PD')+'</p></section>';
}
function cultureTranslationNote(a){return state.lang!=='fr'&&a&&!translated(a)?'<p class="micro">'+t('s_notrans')+'</p>':'';}
function cultureImage(im,title){
 if(!im||!imageLocation(im,im.url))return '';
 const u=imageLocation(im,im.url), full=imageLocation(im,im.link)||u, credit=im.credit||'', license=im.license||'';
 return `<figure class="culture-image"><a href="${esc(full)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t('image_enlarge',{n:title}))}"><img src="${esc(u)}" loading="lazy" alt="${esc(title)}" referrerpolicy="no-referrer"><span class="micro">${t('image_enlarge',{n:''})} ↗</span></a><figcaption class="micro"><details class="image-sources"><summary>${esc(t('s_sources'))}</summary>${im.kind==='graphic'?esc(({fr:'Illustration graphique générée par LBI, non documentaire.',en:'LBI-generated graphic illustration, not documentary.',es:'Ilustración gráfica generada por LBI, no documental.',de:'Von LBI erzeugte Grafik, kein Dokumentarfoto.',it:'Illustrazione grafica generata da LBI, non documentaria.',ar:'رسم توضيحي من إنتاج LBI، وليس صورة وثائقية.',zh:'LBI生成的示意图，并非纪实照片。'})[state.lang]||'Illustration LBI'):im.kind==='ai'?esc(t('ai_image_note')):(link(im.link,credit)||esc(credit))}${license?' · '+(link(im.licenseUrl,license)||esc(license)):''}</details></figcaption></figure>`;
}
const CULTURE_COPY={"fr":["La parenthèse culturelle","Un jour, un mot","Les découvertes du jour","Choisir une découverte","Un jour, une date","Un mot sur l’auteur","Traduction proposée par LBI","Précédente","Suivante","Découverte","Ce mot est en cours de vérification."],"en":["A moment for culture","A word a day","Daily discoveries","Choose a discovery","A date a day","About the author","LBI translation","Previous","Next","Discovery","This word is being verified."],"es":["Un paréntesis cultural","Una palabra al día","Descubrimientos del día","Elegir un descubrimiento","Una fecha al día","Sobre el autor","Traducción de LBI","Anterior","Siguiente","Descubrimiento","Esta palabra está siendo verificada."],"de":["Eine kulturelle Auszeit","Ein Wort am Tag","Entdeckungen des Tages","Eine Entdeckung wählen","Ein Datum am Tag","Über den Autor","LBI-Übersetzung","Zurück","Weiter","Entdeckung","Dieses Wort wird gerade geprüft."],"it":["Una parentesi culturale","Una parola al giorno","Scoperte del giorno","Scegli una scoperta","Una data al giorno","Sull’autore","Traduzione LBI","Precedente","Successiva","Scoperta","Questa parola è in fase di verifica."],"ar":["استراحة ثقافية","كلمة كل يوم","اكتشافات اليوم","اختر اكتشافًا","تاريخ كل يوم","عن المؤلف","ترجمة LBI","السابق","التالي","اكتشاف","هذه الكلمة قيد التحقق."],"zh":["文化小憩","每日一词","每日发现","选择文化发现","每日一日历","作者简介","LBI译文","上一项","下一项","发现","该词条正在核实。"]};
const CULTURE_ORDER=['word','portrait','photo','classic','history','film','song'];
let cultureIndex=0;
function cultureCopy(i){return (CULTURE_COPY[state.lang]||CULTURE_COPY.fr)[i];}
function cultureLabel(k){return k==='word'?cultureCopy(1):k==='portrait'?t('nav_portrait'):k==='history'?cultureCopy(4):t('art_'+k);}
function wordDayCard(){
 const w=window.LBI_DAILY_WORDS?.get(data?.date,state.lang);if(!w)return infoEmpty(cultureCopy(10));
 return `<article class="story artwork daily-word" data-topic-color="culture"><span class="eyebrow">${esc(cultureCopy(1))}</span><h3 lang="fr" dir="ltr">${esc(w.word.charAt(0).toUpperCase()+w.word.slice(1))}</h3><p class="word-grammar">${esc(w.grammar)}</p><p><strong>${esc(w.definition)}</strong></p><blockquote class="word-quote" lang="fr" dir="ltr">« ${esc(w.quote)} »</blockquote>${w.quoteTranslation?`<p class="word-translation"><strong>${esc(cultureCopy(6))}</strong><br>${esc(w.quoteTranslation)}</p>`:''}<p class="word-credit"><strong>${esc(w.author)}</strong> · <cite lang="fr">${esc(w.work)}</cite> (${esc(w.year)})<br><span lang="fr">${esc(w.section)}</span></p>${qqoqcp(w)}<aside class="stake-box"><h4>${esc(cultureCopy(5))}</h4><p>${esc(w.authorNote)}</p></aside><details class="source-disclosure"><summary>${esc(t('s_sources'))}</summary><ul>${w.sources.map(s=>`<li>${link(s.url,s.name)}</li>`).join('')}</ul></details></article>`;
}
function changeCulture(index,relative=false){const n=relative?cultureIndex+index:index;if(!Number.isInteger(n)||n<0||n>=CULTURE_ORDER.length)return;cultureIndex=n;render();const e=$('culture-current');e?.focus({preventScroll:true});$('culture-controls')?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
function culture(){
 const hist=sx((data?.history||[])[0]), arts=(data?.artworks||[]).map(sx);
 const h=hist?`<article class="story" data-topic-color="history"><span class="year">${esc(hist.year)}</span><h3>${esc(hist.title)}</h3>${cultureTranslationNote(hist)}${cultureImage(hist.image,hist.title)}${contextHtml(hist.context)}<h4>${t('s_summary')}</h4><p>${esc(hist.description)}</p>${qqoqcp(hist)}${stakeHtml(hist.stake)}<p class="micro">${link(hist.sourceUrl,hist.source)}</p></article>`:infoEmpty(t('hist_none'),t('hist_none_d'));
 const art=(kind)=>{const a=arts.find(x=>x.kind===kind);if(!a)return `<article class="story artwork"><span class="eyebrow">${t(kind==='photo'?'art_photo':'art_classic')}</span>${infoEmpty(t('art_none'))}</article>`;return `<article class="story artwork" data-topic-color="culture"><span class="eyebrow">${t(kind==='photo'?'art_photo':'art_classic')}</span><h3>${esc(a.title)}</h3>${cultureTranslationNote(a)}${cultureImage(a.image,a.title)}${qqoqcp(a)}${a.relation?`<aside class="stake-box"><h4>${t('art_relation')}</h4><p>${esc(a.relation)}</p></aside>`:''}<p class="micro">${link(a.sourceUrl,a.source)}</p></article>`;};
 const recit=(kind)=>{const a=sx(data?.[kind]), label=t('art_'+kind);return `<article class="story artwork" data-topic-color="culture"><span class="eyebrow">${esc(label)}</span>${a?`<h3>${esc(a.title)}</h3>${cultureTranslationNote(a)}${cultureImage(a.image,a.title)}${contextHtml(a.context)}${a.description?`<h4>${t('s_summary')}</h4><p>${esc(a.description)}</p>`:''}${qqoqcp(a)}${stakeHtml(a.stake)}${kind==='song'?songLyricsHtml(a):''}${a.relation?`<aside class="stake-box"><h4>${t('art_relation')}</h4><p>${esc(a.relation)}</p></aside>`:''}<p class="micro">${link(a.sourceUrl,a.source)}</p>`:infoEmpty(t('art_none'))}</article>`;};
 const key=CULTURE_ORDER[cultureIndex],label=cultureLabel(key),renderers={word:wordDayCard,portrait:()=>portraitDayPage(true),photo:()=>art('photo'),classic:()=>art('classic'),history:()=>`<h2 class="section-heading">${esc(t('history_today',{d:fmt({day:'numeric',month:'long'}).format(new Date((data?.date||currentDay())+'T12:00:00Z'))}))}</h2>${h}`,film:()=>recit('film'),song:()=>recit('song')};
 return `<button class="mbtn ghost" data-tab="journal">← ${t('nav_journal')}</button>${header(cultureCopy(0),cultureCopy(2))}<div class="culture-controls" id="culture-controls"><details class="culture-menu"><summary aria-label="${esc(cultureCopy(3))}"><span class="culture-hamburger" aria-hidden="true"><i></i><i></i><i></i></span><strong>${esc(label)}</strong><span aria-hidden="true">⌄</span></summary><nav aria-label="${esc(cultureCopy(3))}">${CULTURE_ORDER.map((k,i)=>`<button type="button" class="culture-choice" data-culture-index="${i}" aria-current="${i===cultureIndex?'page':'false'}">${esc(cultureLabel(k))}</button>`).join('')}</nav></details><div class="culture-arrows"><button type="button" class="culture-arrow" data-culture-step="-1" aria-label="${esc(cultureCopy(7))}" ${cultureIndex===0?'disabled':''}>${state.lang==='ar'?'›':'‹'}</button><span class="culture-count" aria-live="polite">${cultureIndex+1} / ${CULTURE_ORDER.length}</span><button type="button" class="culture-arrow" data-culture-step="1" aria-label="${esc(cultureCopy(8))}" ${cultureIndex===CULTURE_ORDER.length-1?'disabled':''}>${state.lang==='ar'?'‹':'›'}</button></div></div><section id="culture-current" class="subsection culture-current" tabindex="-1" aria-label="${esc(label)}">${renderers[key]()}</section>`;
}
function mapSlot(k){return window.LBI_MAPS?window.LBI_MAPS.slot(k):'';}
function reperes(){
 const checks=data?.checks||{};const src=data?.sources||[];
 return `${header(t('reperes_h'),t('reperes_k'))}<section class="subsection"><h2 class="section-heading">${esc(t('weather_h',{p:place().name}))}</h2>${placeBar()}${weatherCard(true)}${mapSlot('weather')}</section><section class="subsection"><h2 class="section-heading">${esc(t('fuel_h',{p:place().name}))}</h2>${fuelCard(true)}${mapSlot('fuel')}${mapSlot('history')}</section><section class="subsection"><h2 class="section-heading">${t('transp')}</h2><p>${esc(t('last_ed',{d:data?fmtDate(data.date):t('none_w')}))}${data?' · '+esc(t('coll',{t:fmtDatetime(data.generatedAt)})):''}.</p><p class="micro">${t('reliab')}</p><ul class="state-log">${[['c_news','actualites'],['c_weather','meteo'],['c_fuel','carburants']].map(([label,key])=>`<li><span>${t(label)}</span><span class="${checks[key]?'good':'bad'}">${checks[key]?t('avail'):t('unavail')}</span></li>`).join('')}</ul><h3 class="section-heading" style="margin-top:26px">${t('feeds_h')}</h3>${src.length?`<ul class="state-log">${src.map(s=>`<li><span>${link(s.url,s.name)}</span><span class="${s.ok?'good':'bad'}">${s.ok?esc(t('feed_ok',{n:s.count})):t('feed_ko')}</span></li>`).join('')}</ul>`:infoEmpty(t('no_feed'))}</section>`;
}
function favoriteCards(){const q=state.q.toLocaleLowerCase(LOC()),items=Object.values(state.saved||{}).filter(a=>(a.title+' '+a.source).toLocaleLowerCase(LOC()).includes(q)).sort((a,b)=>String(b.publishedAt||'').localeCompare(a.publishedAt||''));return items.length?items.map(mediaCard).join(''):infoEmpty(t('fav_none'),t('fav_none_d'));}
D.archive_help=['Retrouvez la dernière édition conservée pour chaque date publiée.','Find the last saved edition for each published date.','Encuentre la última edición guardada de cada fecha publicada.'];EXTRA_I18N.archive_help=['Finden Sie die letzte gespeicherte Ausgabe jedes veröffentlichten Datums.','Ritrova l’ultima edizione conservata per ogni data pubblicata.','اعثر على آخر عدد محفوظ لكل تاريخ نشر.','查找每个发布日期保存的最后一期。'];
D.archive_back=['Revenir à l’édition actuelle','Return to the current edition','Volver a la edición actual'];EXTRA_I18N.archive_back=['Zur aktuellen Ausgabe zurück','Torna all’edizione attuale','العودة إلى العدد الحالي','返回当前刊期'];
D.archive_select=['Choisir une date','Choose a date','Elegir una fecha'];EXTRA_I18N.archive_select=['Datum wählen','Scegli una data','اختر تاريخًا','选择日期'];
EXTRA_I18N.nav_archives=['Archiv','Archivio','الأرشيف','档案'];
EXTRA_I18N.old_h=['Frühere Ausgaben','Edizioni precedenti','الأعداد السابقة','往期刊物'];
EXTRA_I18N.no_arch=['Kein Archiv veröffentlicht','Nessun archivio pubblicato','لا يوجد أرشيف منشور','暂无已发布存档'];
EXTRA_I18N.archived_chip=['Archivierte Ausgabe','Edizione archiviata','عدد مؤرشف','存档刊期'];
function archivePage(){
 const past=archiveIndex.filter(x=>x.date!==latest?.date).slice().sort((a,b)=>b.date.localeCompare(a.date));
 return '<button class="mbtn ghost" data-archive-latest="1">← '+esc(t('archive_back'))+'</button>'+header(t('nav_archives'),t('old_h'))+'<section class="subsection"><p>'+esc(t('archive_help'))+'</p><div class="controls"><label for="edition-select">'+esc(t('archive_select'))+'</label><select id="edition-select" aria-label="'+esc(t('archive_select'))+'"><option value="" disabled '+(!state.selectedDate?'selected':'')+'>'+esc(t('archive_select'))+'</option>'+past.map(x=>'<option value="'+esc(x.date)+'" '+(x.date===state.selectedDate?'selected':'')+'>'+esc(fmtDate(x.date))+'</option>').join('')+'</select></div>'+(past.length?'':infoEmpty(t('no_arch')))+'</section>';
}
function archives(){
 return `${header(t('arch_h'),t('arch_k'))}<section class="subsection"><h2 class="section-heading">${t('old_h')}</h2><p class="micro">${t('old_note')}</p><div class="controls"><label for="edition-select">${t('ed_lbl')}</label><select id="edition-select" aria-label="${esc(t('old_h'))}"><option value="">${t('latest_opt')}</option>${archiveIndex.map(x=>`<option value="${esc(x.date)}" ${x.date===state.selectedDate?'selected':''}>${esc(fmtDate(x.date))}</option>`).join('')}</select><button id="refresh" data-refresh="1">${t('refresh')}</button></div>${archiveIndex.length?'':infoEmpty(t('no_arch'))}${state.selectedDate?`<p class="micro">${esc(t('ed_sel',{d:fmtDate(state.selectedDate)}))}</p>`:''}</section><section class="subsection"><h2 class="section-heading">${t('fav_h')}</h2><label class="sr-only" for="search">${t('fav_search')}</label><input type="search" id="search" value="${esc(state.q)}" placeholder="${esc(t('fav_ph'))}"><div id="favorite-list">${favoriteCards()}</div></section><section class="subsection"><h2 class="section-heading">${t('prefs')}</h2><p class="micro">${t('lang_h')}</p><div class="controls">${ORDER.map(l=>`<button data-lang="${l}" aria-pressed="${state.lang===l}">${LANGS[l][0]}</button>`).join('')}</div><p class="micro">${t('typo')}</p><div class="controls"><button data-size="-1" aria-label="${esc(t('smaller'))}">A−</button><button data-size="1" aria-label="${esc(t('bigger'))}">A+</button></div><p class="micro">${t('look')}</p><div class="controls">${[['auto','th_auto'],['light','th_light'],['dark','th_dark']].map(x=>`<button data-theme="${x[0]}" aria-pressed="${state.theme===x[0]}">${t(x[1])}</button>`).join('')}</div><p class="micro">${t('ink')}</p><div class="controls">${PALETTE.map((c,i)=>`<button data-accent="${c}" aria-pressed="${state.accent===c}"><span style="color:${c}">●</span> ${t('col'+i)}</button>`).join('')}</div></section>`;
}
function settings(){
 const archived=archives(), first=archived.indexOf('<section class="subsection"><h2 class="section-heading">'+t('fav_h'));
 return '<button class="mbtn ghost" data-tab="journal">← '+t('nav_journal')+'</button>'+header(t('prefs'),t('prefs'))+(window.LBI_PROFILE?.section()||'')+'<section class="subsection"><h2 class="section-heading">'+t('local_pref')+'</h2>'+placeBar()+'</section>'+(first>=0?archived.slice(first):'');
}
function nationalWeather(){return window.LBI_FRANCE_WEATHER?.render()||infoEmpty(t('w_na'));}
// Dossier spécial : contenu long, distinct de la synthèse de la Une.
const DOSSIER_COPY={
 fr:['Dossier spécial','Lire le dossier','Retour à l’actualité','Chiffres clés','Déclarations et témoignages','Documents','Sources','Dossier non disponible','Illustration générée, non documentaire','Photographie d’archive'],
 en:['Special report','Read the special report','Back to the news','Key figures','Statements and testimony','Documents','Sources','Special report unavailable','Generated illustration, not a documentary image','Archive photograph'],
 es:['Reportaje especial','Leer el reportaje','Volver a la actualidad','Cifras clave','Declaraciones y testimonios','Documentos','Fuentes','Reportaje no disponible','Ilustración generada, no documental','Fotografía de archivo'],
 de:['Sonderbericht','Sonderbericht lesen','Zurück zu den Nachrichten','Kennzahlen','Aussagen und Zeugnisse','Dokumente','Quellen','Sonderbericht nicht verfügbar','Generierte Illustration, kein Dokumentarfoto','Archivfoto'],
 it:['Approfondimento','Leggi l’approfondimento','Torna alle notizie','Cifre chiave','Dichiarazioni e testimonianze','Documenti','Fonti','Approfondimento non disponibile','Illustrazione generata, non documentaria','Fotografia d’archivio'],
 ar:['ملف خاص','اقرأ الملف الخاص','العودة إلى الأخبار','أرقام رئيسية','تصريحات وشهادات','وثائق','المصادر','الملف الخاص غير متاح','رسم مولّد غير وثائقي','صورة أرشيفية'],
 zh:['特别报道','阅读特别报道','返回新闻','关键数据','声明与证言','文件','来源','暂无特别报道','生成的示意图，非纪实照片','档案照片']
};
const dossierCopy=i=>(DOSSIER_COPY[state.lang]||DOSSIER_COPY.fr)[i];
function activeDossier(d=data){
 const dossier=d?.specialDossier;
 return dossier&&globalThis.LBIDossier?.validate(dossier,d).ok?dossier:null;
}
function dossierRefs(refs,sources){
 return (refs||[]).map(i=>{const x=sources[i];return x&&safeUrl(x.link)?`<a class="dossier-ref" href="${esc(safeUrl(x.link))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(dossierCopy(6)+' '+(i+1)+' : '+x.name)}" title="${esc(x.name)}">[${i+1}]</a>`:'';}).join(' ');
}
function dossierImage(im,caption){
 const u=im.kind==='ai'&&/^\.\/assets\/[a-z0-9/_-]+\.webp$/i.test(im.url||'')?im.url:imageLocation(im,im.url);if(!u)return '';
 const archive=['archive','portrait'].includes(im.kind);
 return `<figure class="dossier-photo"><a href="${esc(safeUrl(im.link)||u)}" target="_blank" rel="noopener noreferrer"><img data-cover="1" src="${esc(u)}" alt="${esc(caption)}" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a><figcaption>${esc(caption)}${im.kind==='ai'?'<span class="micro"> · '+esc(dossierCopy(8))+'</span>':archive?'<span class="micro"> · '+esc(dossierCopy(9))+'</span>':''}<details class="image-sources"><summary>${esc(dossierCopy(6))}</summary>${link(im.link,im.credit)||esc(im.credit)}${im.license?' · '+(link(im.licenseUrl,im.license)||esc(im.license)):''}</details></figcaption></figure>`;
}
function dossierPage(){
 const d=activeDossier(),back=`<button class="mbtn ghost" type="button" data-tab="journal">← ${esc(dossierCopy(2))}</button>`;
 if(!d)return back+infoEmpty(dossierCopy(7));
 const tr=state.lang==='fr'?null:d.i18n[state.lang], title=tr?.title||d.title,intro=tr?.intro||d.intro;
 const pictures=(d.images||[]).map((im,i)=>dossierImage(im,tr?.imageCaptions?.[i]||im.caption));
 const sections=d.sections.map((x,i)=>`<section class="dossier-section"><h4>${esc(tr?.sections?.[i]?.title||x.title)}</h4><p>${esc(tr?.sections?.[i]?.text||x.text)}</p><p class="dossier-refs">${dossierRefs(x.sourceRefs,d.sources)}</p></section>`).join('');
 const figures=(d.figures||[]).map((f,i)=>{
   const source=d.sources[f.sourceRefs[0]],translated=tr?.figures?.[i], data={chart:{...f,source}};
   if(translated)data.i18n={[state.lang]:{chart:translated}};
   return `<div class="dossier-figure">${chartHtml(data)}<p class="dossier-refs">${dossierRefs(f.sourceRefs,d.sources)}</p></div>`;
 }).join('');
 const testimonies=(d.testimonies||[]).map((x,i)=>`<div class="dossier-testimony"><h4>${esc(x.speaker)}</h4><p class="dossier-role">${esc(tr?.testimonies?.[i]?.role||x.role)}</p><p>${esc(tr?.testimonies?.[i]?.text||x.text)}</p><p class="dossier-refs">${dossierRefs(x.sourceRefs,d.sources)}</p></div>`).join('');
 const documents=(d.documents||[]).map((x,i)=>`<li><strong>${link(x.url,tr?.documents?.[i]?.title||x.title)}</strong><p>${esc(tr?.documents?.[i]?.description||x.description)}</p><p class="dossier-refs">${dossierRefs(x.sourceRefs,d.sources)}</p></li>`).join('');
 const sourceList=d.sources.map((x,i)=>`<li><span class="dossier-source-no">${i+1}.</span> ${link(x.link,x.name+' · '+x.title)}${x.publishedAt?' <span class="micro">· '+esc(x.publishedAt.slice(0,10))+'</span>':''}</li>`).join('');
 return back+`<article id="special-dossier" class="story dossier-story" tabindex="-1"><span class="eyebrow dossier-eyebrow">${esc(dossierCopy(0))}</span><h2 class="section-title">${esc(title)}</h2><p class="dossier-intro">${esc(intro)}</p>${pictures[0]||''}${sections}${figures?'<section class="dossier-section"><h4>'+esc(dossierCopy(3))+'</h4>'+figures+'</section>':''}${pictures.length>1?'<div class="dossier-gallery">'+pictures.slice(1).join('')+'</div>':''}${testimonies?'<section class="dossier-section"><h4>'+esc(dossierCopy(4))+'</h4>'+testimonies+'</section>':''}${documents?'<section class="dossier-section"><h4>'+esc(dossierCopy(5))+'</h4><ul class="dossier-documents">'+documents+'</ul></section>':''}<details class="dossier-source-list"><summary>${esc(dossierCopy(6))} (${d.sources.length})</summary><ol>${sourceList}</ol></details></article>`;
}
function renderDossierStrip(){
 const strip=$('dossier-strip');if(!strip)return;
 const d=['journal','une'].includes(state.tab)&&activeDossier();
 strip.hidden=!d;strip.setAttribute('aria-label',dossierCopy(0));
 if(!d){strip.innerHTML='';return;}
 const title=state.lang==='fr'?d.title:d.i18n[state.lang]?.title||d.title;
 strip.innerHTML=`<button class="dossier-button" data-dossier="1" type="button" aria-label="${esc(dossierCopy(1)+' : '+title)}"><span class="dossier-label">${esc(dossierCopy(0))}</span><strong>${esc(title)}</strong><span class="dossier-arrow" aria-hidden="true">→</span></button>`;
}
const PAGES={une:home,journal,culture,portrait:portraitDayPage,settings,archives:archivePage,weather:nationalWeather,dossier:dossierPage};
let menuOpen=false;
function setMenu(open){menuOpen=!!open;const nav=$('section-nav'),button=$('menu-toggle');if(nav)nav.hidden=!menuOpen;if(button){button.setAttribute('aria-expanded',String(menuOpen));button.setAttribute('aria-label',t('menu'));}}
const PRIORITY_COPY={
 fr:['Information prioritaire','Catastrophe','Enlèvement','Crise climatique','Crise politique','Crise économique','Crise militaire'],
 en:['Priority news','Disaster','Kidnapping','Climate crisis','Political crisis','Economic crisis','Military crisis'],
 es:['Información prioritaria','Catástrofe','Secuestro','Crisis climática','Crisis política','Crisis económica','Crisis militar'],
 de:['Vorrangige Information','Katastrophe','Entführung','Klimakrise','Politische Krise','Wirtschaftskrise','Militärische Krise'],
 it:['Informazione prioritaria','Catastrofe','Rapimento','Crisi climatica','Crisi politica','Crisi economica','Crisi militare'],
 ar:['خبر ذو أولوية','كارثة','اختطاف','أزمة مناخية','أزمة سياسية','أزمة اقتصادية','أزمة عسكرية'],
 zh:['重点资讯','灾害','绑架','气候危机','政治危机','经济危机','军事危机']
};
const PRIORITY_KEYS=['disaster','kidnapping','climate','political','economic','military'];
function activePriority(d){const p=d?.priority;return p&&typeof p.storyId==='string'&&PRIORITY_KEYS.includes(p.category)&&Number.isInteger(p.sourceCount)&&p.sourceCount>=3&&Date.parse(p.expiresAt)>Date.now()&&Date.parse(p.expiresAt)-Date.parse(p.checkedAt)<=3*3600e3?p:null;}
let renderedPriority='';
function renderPriority(){
 const area=$('priority-strip');if(!area)return;
 const p=['journal','une'].includes(state.tab)&&!state.selectedDate?activePriority(data):null;
 const item=p?editionFeed(data).find(s=>s.id===p.storyId&&!s._raw):null;
 const title=item&&sx(item).priorityTitle,copy=PRIORITY_COPY[state.lang]||PRIORITY_COPY.fr;
 const token=title?JSON.stringify([p.storyId,p.category,state.lang,title,p.expiresAt]):'';
 if(token===renderedPriority&&area.hidden===!token)return;renderedPriority=token;
 area.hidden=!token;area.setAttribute('aria-label',copy[0]);
 area.innerHTML=token?`<button type="button" class="priority-button" data-priority-story="${esc(p.storyId)}"><span class="priority-label"><span aria-hidden="true">●</span> ${esc(copy[0])} <span class="priority-category">· ${esc(copy[PRIORITY_KEYS.indexOf(p.category)+1])}</span></span><strong>${esc(title)}</strong><span class="priority-arrow" aria-hidden="true">→</span></button>`:'';
}

function render(){
 setTheme();
 document.documentElement.lang=state.lang==='zh'?'zh-Hans':state.lang;
 document.documentElement.dir=state.lang==='ar'?'rtl':'ltr';
 $('topline').textContent='Tous droits réservés à LUDOVIC BROCHARD-PIEL';$('kicker').textContent=t('kicker');$('tagline').textContent=t('tagline');
 $('today').textContent=fmt({weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());
 const sel=$('lang');sel.setAttribute('aria-label',t('lang_h'));sel.innerHTML=ORDER.map(l=>`<option value="${l}"${l===state.lang?' selected':''}>${LANGS[l][0]}</option>`).join('');
 const topNav=$('section-nav');if(topNav){topNav.setAttribute('aria-label',t('menu'));topNav.innerHTML=[['settings','prefs'],['journal','nav_journal'],['culture','nav_culture'],['archives','nav_archives'],['weather','weather'],['ludo-photo','']].map(([id,key])=>id==='ludo-photo'?'<a class="photo-link" href="https://ludo-photo.com/" target="_blank" rel="noopener noreferrer">ludo-photo</a>':`<button type="button" data-tab="${id}" aria-current="${state.tab===id?'page':'false'}">${esc(t(key))}</button>`).join('');}setMenu(menuOpen);renderPriority();renderDossierStrip();window.LBI_CITY?.setEditorialLead(data&&!state.selectedDate?editionFeed(data)[0]:null,data?.date,data?.storiesAt||data?.generatedAt);
 banner();
 const content=PAGES[state.tab]||home;
 $('app').innerHTML=`<div class="page">${content()}${(state.tab==='une'||state.tab==='journal')?staleNote():''}${footer()}</div>`;
 if(state.tab==='weather')window.LBI_FRANCE_WEATHER?.mount();
 $('nav').setAttribute('aria-label',t('menu'));
 $('nav').innerHTML=NAV.map(([id,key,svg])=>`<button type="button" data-tab="${id}" aria-current="${state.tab===id?'page':'false'}"><svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg>${t(key)}</button>`).join('');
 document.title=(state.tab==='dossier'?dossierCopy(0):t(({journal:'nav_journal',une:'nav_journal',culture:'nav_culture',portrait:'nav_portrait',settings:'prefs',archives:'nav_archives',weather:'weather'})[state.tab]||'nav_une'))+' — LA BONNE INFO';
}

// ---------- Données ----------
async function requestJson(path){const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);return r.json();}
function validateEdition(j){return j&&j.schemaVersion===2&&/^\d{4}-\d\d-\d\d$/.test(j.date)&&j.news&&typeof j.news==='object'&&Array.isArray(j.news.france)&&Array.isArray(j.news.monde);}
async function loadLatest(){try{const j=await requestJson('./data/latest.json');if(!validateEdition(j))throw Error('Format inattendu');try{const seed=await requestJson('./data/local-pilot.json');if(seed?.schemaVersion===1&&Array.isArray(seed.stories))j.localPilot=seed;}catch(_){}latest=j;data=j;state.selectedDate='';loadStatus='ready';networkFailure=!navigator.onLine;render();await refreshLocal();}catch(_){loadStatus='unavailable';if(!data)data=null;networkFailure=true;}render();}
// Météo et carburants du lieu choisi (position de l'appareil, ville saisie, ou lieu par défaut).
async function refreshLocal(){
 if(!latest)return;
 const before=place();
 try{
  if((!before.region||!before.department||!before.communeCode)&&window.LBI_PLACE?.resolveLocation){
   const resolved=await window.LBI_PLACE.resolveLocation(before);
   if(resolved&&state.place===before){state.place=resolved;persist();}
  }
 }catch(_){}
 render();
}
async function useGeolocation(silent){
 if(!window.LBI_PLACE)return;
 placeUi.busy=true;placeUi.msg=silent?'':t('allow');placeUi.results=[];if(!silent)render();
 try{state.place=await window.LBI_PLACE.locate();persist();placeUi.msg='';}
 catch(e){placeUi.msg=e&&e.code===1?t('denied'):t('notfound');}
 placeUi.busy=false;render();await refreshLocal();
}
async function searchCity(q){
 q=String(q||'').trim();if(q.length<2)return;
 placeUi.msg=t('searching');placeUi.results=[];render();
 try{placeUi.results=await window.LBI_PLACE.search(q);placeUi.msg=placeUi.results.length?'':t('nocity');}
 catch(_){placeUi.msg=t('searchko');}
 render();
}
async function pickCity(i){
 const r=placeUi.results[i];if(!r)return;
 state.place={...r,mode:'manual'};persist();placeUi.results=[];placeUi.msg='';render();await refreshLocal();
}
async function loadArchiveIndex(){try{const result=await requestJson('./data/index.json');archiveIndex=Array.isArray(result)?result.filter(v=>/^\d{4}-\d\d-\d\d$/.test(v.date)&&v.path===`data/editions/${v.date}.json`):[];}catch(_){archiveIndex=[];}if(state.tab==='settings'||state.tab==='archives')render();}
async function selectArchive(value){if(!value){if(latest){data=latest;state.selectedDate='';state.tab='journal';feedIndex=0;feedKey='';render();window.scrollTo(0,0);}else loadLatest();return;}if(!archiveIndex.some(x=>x.date===value))return;try{const archive=await requestJson('./data/editions/'+value+'.json');if(!validateEdition(archive)||archive.date!==value)throw Error('Archive invalide');data=archive;state.selectedDate=value;state.tab='journal';feedIndex=0;feedKey='';cultureIndex=0;render();window.scrollTo(0,0);}catch(_){alert(t('alert_load'));}}
function toggleSaved(id){
 if(!data)return;
 if(state.saved[id]){delete state.saved[id];persist();render();return;}
 const s=allStories(data).find(a=>a.id===id);
 if(s){const first=(s.sources||[])[0];if(!first)return;state.saved[id]={id,title:sx(s).title,link:first.link,source:sourceNames(s),publishedAt:first.publishedAt};}
 else{const item=[...(data.news?.france||[]),...(data.news?.monde||[])].find(a=>a.id===id);if(!item)return;state.saved[id]={id:item.id,title:item.title,link:item.link,source:item.source,publishedAt:item.publishedAt};}
 persist();render();
}
function changeFeed(step){if(!data)return;const total=editionFeed(data).length,newIndex=feedIndex+step;if(newIndex<0||newIndex>=total)return;feedIndex=newIndex;render();const focus=$('current-story');focus?.focus({preventScroll:true});focus?.scrollIntoView({block:'start',behavior:'smooth'});}
let swipeStart=null;
document.addEventListener('touchstart',event=>{const target=event.target.closest?.('#current-story,#culture-current');if(!target||event.touches.length!==1||event.target.closest('button,a,summary,details,input,textarea,.chart')){swipeStart=null;return;}const p=event.touches[0];swipeStart={x:p.clientX,y:p.clientY,time:Date.now(),target};},{passive:true});
document.addEventListener('touchcancel',()=>{swipeStart=null;},{passive:true});
document.addEventListener('touchend',event=>{const start=swipeStart;swipeStart=null;if(!start||event.changedTouches.length!==1||Date.now()-start.time>900)return;const p=event.changedTouches[0],dx=p.clientX-start.x,dy=p.clientY-start.y;if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)*1.5)return;const step=(dx<0?1:-1)*(state.lang==='ar'?-1:1);if(start.target.id==='culture-current')changeCulture(step,true);else changeFeed(step);},{passive:true});
document.addEventListener('click',event=>{const el=event.target.closest('button');if(el?.id==='menu-toggle'){setMenu(!menuOpen);return;}if(menuOpen&&!event.target.closest('.menu-wrap'))setMenu(false);if(event.target.closest('#section-nav a'))setMenu(false);if(!el)return;if(el.dataset.archiveLatest){selectArchive('');return;}if(el.dataset.cultureIndex!==undefined){changeCulture(Number(el.dataset.cultureIndex));return;}if(el.dataset.cultureStep){changeCulture(Number(el.dataset.cultureStep),true);return;}if(el.dataset.localJump){const i=editionFeed(data).findIndex(s=>s._scope==='local');if(i>=0){feedIndex=i;render();$('current-story')?.scrollIntoView({block:'start',behavior:'smooth'});}return;}if(el.dataset.priorityStory){const i=data?editionFeed(data).findIndex(s=>s.id===el.dataset.priorityStory):-1;if(i>=0){state.tab='journal';feedIndex=i;render();const focus=$('current-story');focus?.focus({preventScroll:true});focus?.scrollIntoView({block:'start',behavior:'smooth'});}return;}if(el.dataset.dossier){if(activeDossier()){setMenu(false);state.tab='dossier';render();const focus=$('special-dossier');focus?.focus({preventScroll:true});focus?.scrollIntoView({block:'start',behavior:'smooth'});}return;}if(el.dataset.headline){setMenu(false);state.tab='journal';feedIndex=0;render();const focus=$('current-story');focus?.focus({preventScroll:true});focus?.scrollIntoView({block:'start',behavior:'smooth'});return;}if(el.dataset.feed){changeFeed(Number(el.dataset.feed));}else if(el.dataset.topic){state.topic=el.dataset.topic;render();}else if(el.dataset.geo){useGeolocation(false);}else if(el.dataset.pick){pickCity(Number(el.dataset.pick));}else if(el.dataset.lang){if(LANGS[el.dataset.lang]){state.lang=el.dataset.lang;persist();render();}}else if(el.dataset.tab){setMenu(false);if(el.dataset.tab==='culture'&&state.tab!=='culture'){const selected=CULTURE_ORDER.indexOf(el.dataset.cultureStart);cultureIndex=selected>=0?selected:0;}state.tab=el.dataset.tab;render();window.scrollTo(0,0);if(state.tab==='archives')loadArchiveIndex();}else if(el.dataset.save){toggleSaved(el.dataset.save);}else if(el.dataset.size){state.size=Math.max(15,Math.min(23,state.size+Number(el.dataset.size)));persist();render();}else if(el.dataset.theme){state.theme=el.dataset.theme;persist();render();}else if(el.dataset.accent){state.accent=el.dataset.accent;persist();render();}else if(el.dataset.refresh){loadLatest();}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuOpen){setMenu(false);$('menu-toggle')?.focus();}else if(event.key==='Escape'&&document.querySelector('.culture-menu[open]')){const m=document.querySelector('.culture-menu[open]');m.open=false;m.querySelector('summary')?.focus();}else if(state.tab==='culture'&&event.target.closest?.('#culture-current')&&!event.target.closest('button,a,input,textarea,summary,details')&&['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();changeCulture((event.key==='ArrowRight'?1:-1)*(state.lang==='ar'?-1:1),true);}});
document.addEventListener('submit',event=>{if(event.target.id==='city-form'){event.preventDefault();searchCity(event.target.querySelector('input')?.value);}});
document.addEventListener('change',event=>{if(event.target.id==='edition-select')selectArchive(event.target.value);else if(event.target.id==='lang'&&LANGS[event.target.value]){state.lang=event.target.value;persist();render();}});
document.addEventListener('input',event=>{if(event.target.id==='search'){state.q=event.target.value;const area=$('favorite-list');if(area)area.innerHTML=favoriteCards();}});
// Une image de couverture qui ne charge pas est simplement retirée.
document.addEventListener('error',event=>{const el=event.target;if(el&&el.tagName==='IMG'&&el.dataset.cover)el.closest('figure')?.remove();},true);
window.addEventListener('online',()=>{networkFailure=false;if(!state.selectedDate)loadLatest();});
if(window.matchMedia)matchMedia('(prefers-color-scheme:dark)').addEventListener?.('change',()=>{if(state.theme==='auto')setTheme();});
render();loadLatest();
// Si la position a déjà été autorisée, on la met à jour discrètement (sans nouvelle fenêtre de permission).
if(state.place?.mode==='gps'&&navigator.permissions?.query)navigator.permissions.query({name:'geolocation'}).then(s=>{if(s.state==='granted')useGeolocation(true);}).catch(()=>{});
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
 let updating=false,hadController=!!navigator.serviceWorker.controller,registration=null;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController&&!updating){updating=true;location.reload();}hadController=true;});
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{registration=r;return r.update();}).catch(()=>{}));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){registration?.update().catch(()=>{});if(!state.selectedDate)loadLatest();}});
}

setInterval(renderPriority,60000);
