// La sincronización con Supabase vive en js/selector-sb.js

// ========================================
// GLOBAL VARIABLES - XV Años Yosselin & 3 Años Ariana
// ========================================
// Lista de fotos en orden de toma. Total: 333 (314 de sesión + 19 retratos)
// OJO: las selecciones se guardan por posición. Las fotos nuevas SIEMPRE van al final; no reordenar ni quitar.
const photos = [
    "imagenes/IMG_5741.webp", "imagenes/IMG_5742.webp", "imagenes/IMG_5743.webp", "imagenes/IMG_5744.webp", "imagenes/IMG_5745.webp",
    "imagenes/IMG_5746.webp", "imagenes/IMG_5747.webp", "imagenes/IMG_5748.webp", "imagenes/IMG_5749.webp", "imagenes/IMG_5750.webp",
    "imagenes/IMG_5751.webp", "imagenes/IMG_5752.webp", "imagenes/IMG_5753.webp", "imagenes/IMG_5754.webp", "imagenes/IMG_5755.webp",
    "imagenes/IMG_5756.webp", "imagenes/IMG_5757.webp", "imagenes/IMG_5758.webp", "imagenes/IMG_5759.webp", "imagenes/IMG_5760.webp",
    "imagenes/IMG_5761.webp", "imagenes/IMG_5762.webp", "imagenes/IMG_5763.webp", "imagenes/IMG_5764.webp", "imagenes/IMG_5765.webp",
    "imagenes/IMG_5766.webp", "imagenes/IMG_5767.webp", "imagenes/IMG_5768.webp", "imagenes/IMG_5769.webp", "imagenes/IMG_5770.webp",
    "imagenes/IMG_5771.webp", "imagenes/IMG_5772.webp", "imagenes/IMG_5773.webp", "imagenes/IMG_5774.webp", "imagenes/IMG_5775.webp",
    "imagenes/IMG_5776.webp", "imagenes/IMG_5777.webp", "imagenes/IMG_5778.webp", "imagenes/IMG_5779.webp", "imagenes/IMG_5780.webp",
    "imagenes/IMG_5781.webp", "imagenes/IMG_5782.webp", "imagenes/IMG_5783.webp", "imagenes/IMG_5784.webp", "imagenes/IMG_5785.webp",
    "imagenes/IMG_5786.webp", "imagenes/IMG_5787.webp", "imagenes/IMG_5788.webp", "imagenes/IMG_5789.webp", "imagenes/IMG_5790.webp",
    "imagenes/IMG_5791.webp", "imagenes/IMG_5792.webp", "imagenes/IMG_5793.webp", "imagenes/IMG_5794.webp", "imagenes/IMG_5795.webp",
    "imagenes/IMG_5796.webp", "imagenes/IMG_5797.webp", "imagenes/IMG_5798.webp", "imagenes/IMG_5799.webp", "imagenes/IMG_5800.webp",
    "imagenes/IMG_5801.webp", "imagenes/IMG_5802.webp", "imagenes/IMG_5803.webp", "imagenes/IMG_5804.webp", "imagenes/IMG_5805.webp",
    "imagenes/IMG_5806.webp", "imagenes/IMG_5807.webp", "imagenes/IMG_5808.webp", "imagenes/IMG_5809.webp", "imagenes/IMG_5810.webp",
    "imagenes/IMG_5811.webp", "imagenes/IMG_5812.webp", "imagenes/IMG_5813.webp", "imagenes/IMG_5814.webp", "imagenes/IMG_5815.webp",
    "imagenes/IMG_5816.webp", "imagenes/IMG_5817.webp", "imagenes/IMG_5818.webp", "imagenes/IMG_5819.webp", "imagenes/IMG_5820.webp",
    "imagenes/IMG_5821.webp", "imagenes/IMG_5822.webp", "imagenes/IMG_5823.webp", "imagenes/IMG_5824.webp", "imagenes/IMG_5825.webp",
    "imagenes/IMG_5826.webp", "imagenes/IMG_5827.webp", "imagenes/IMG_5828.webp", "imagenes/IMG_5829.webp", "imagenes/IMG_5830.webp",
    "imagenes/IMG_5831.webp", "imagenes/IMG_5832.webp", "imagenes/IMG_5833.webp", "imagenes/IMG_5834.webp", "imagenes/IMG_5835.webp",
    "imagenes/IMG_5836.webp", "imagenes/IMG_5837.webp", "imagenes/IMG_5838.webp", "imagenes/IMG_5839.webp", "imagenes/IMG_5840.webp",
    "imagenes/IMG_5841.webp", "imagenes/IMG_5842.webp", "imagenes/IMG_5843.webp", "imagenes/IMG_5844.webp", "imagenes/IMG_5845.webp",
    "imagenes/IMG_5846.webp", "imagenes/IMG_5847.webp", "imagenes/IMG_5848.webp", "imagenes/IMG_5849.webp", "imagenes/IMG_5850.webp",
    "imagenes/IMG_5851.webp", "imagenes/IMG_5852.webp", "imagenes/IMG_5853.webp", "imagenes/IMG_5854.webp", "imagenes/IMG_5855.webp",
    "imagenes/IMG_5856.webp", "imagenes/IMG_5857.webp", "imagenes/IMG_5858.webp", "imagenes/IMG_5859.webp", "imagenes/IMG_5860.webp",
    "imagenes/IMG_5861.webp", "imagenes/IMG_5862.webp", "imagenes/IMG_5863.webp", "imagenes/IMG_5864.webp", "imagenes/IMG_5865.webp",
    "imagenes/IMG_5866.webp", "imagenes/IMG_5867.webp", "imagenes/IMG_5868.webp", "imagenes/IMG_5869.webp", "imagenes/IMG_5870.webp",
    "imagenes/IMG_5871.webp", "imagenes/IMG_5872.webp", "imagenes/IMG_5873.webp", "imagenes/IMG_5874.webp", "imagenes/IMG_5875.webp",
    "imagenes/IMG_5876.webp", "imagenes/IMG_5877.webp", "imagenes/IMG_5878.webp", "imagenes/IMG_5879.webp", "imagenes/IMG_5880.webp",
    "imagenes/IMG_5881.webp", "imagenes/IMG_5882.webp", "imagenes/IMG_5883.webp", "imagenes/IMG_5884.webp", "imagenes/IMG_5885.webp",
    "imagenes/IMG_5886.webp", "imagenes/IMG_5887.webp", "imagenes/IMG_5888.webp", "imagenes/IMG_5889.webp", "imagenes/IMG_5890.webp",
    "imagenes/IMG_5891.webp", "imagenes/IMG_5892.webp", "imagenes/IMG_5893.webp", "imagenes/IMG_5894.webp", "imagenes/IMG_5895.webp",
    "imagenes/IMG_5896.webp", "imagenes/IMG_5897.webp", "imagenes/IMG_5898.webp", "imagenes/IMG_5899.webp", "imagenes/IMG_5900.webp",
    "imagenes/IMG_5901.webp", "imagenes/IMG_5902.webp", "imagenes/IMG_5903.webp", "imagenes/IMG_5904.webp", "imagenes/IMG_5905.webp",
    "imagenes/IMG_5906.webp", "imagenes/IMG_5907.webp", "imagenes/IMG_5908.webp", "imagenes/IMG_5909.webp", "imagenes/IMG_5910.webp",
    "imagenes/IMG_5911.webp", "imagenes/IMG_5912.webp", "imagenes/IMG_5913.webp", "imagenes/IMG_5914.webp", "imagenes/IMG_5915.webp",
    "imagenes/IMG_5916.webp", "imagenes/IMG_5917.webp", "imagenes/IMG_5918.webp", "imagenes/IMG_5919.webp", "imagenes/IMG_5920.webp",
    "imagenes/IMG_5921.webp", "imagenes/IMG_5922.webp", "imagenes/IMG_5923.webp", "imagenes/IMG_5924.webp", "imagenes/IMG_5925.webp",
    "imagenes/IMG_5926.webp", "imagenes/IMG_5927.webp", "imagenes/IMG_5928.webp", "imagenes/IMG_5929.webp", "imagenes/IMG_5930.webp",
    "imagenes/IMG_5931.webp", "imagenes/IMG_5932.webp", "imagenes/IMG_5933.webp", "imagenes/IMG_5934.webp", "imagenes/IMG_5935.webp",
    "imagenes/IMG_5936.webp", "imagenes/IMG_5937.webp", "imagenes/IMG_5938.webp", "imagenes/IMG_5939.webp", "imagenes/IMG_5940.webp",
    "imagenes/IMG_5941.webp", "imagenes/IMG_5942.webp", "imagenes/IMG_5943.webp", "imagenes/IMG_5944.webp", "imagenes/IMG_5945.webp",
    "imagenes/IMG_5946.webp", "imagenes/IMG_5947.webp", "imagenes/IMG_5948.webp", "imagenes/IMG_5949.webp", "imagenes/IMG_5950.webp",
    "imagenes/IMG_5951.webp", "imagenes/IMG_5952.webp", "imagenes/IMG_5953.webp", "imagenes/IMG_5954.webp", "imagenes/IMG_5955.webp",
    "imagenes/IMG_5956.webp", "imagenes/IMG_5957.webp", "imagenes/IMG_5958.webp", "imagenes/IMG_5959.webp", "imagenes/IMG_5960.webp",
    "imagenes/IMG_5961.webp", "imagenes/IMG_5962.webp", "imagenes/IMG_5963.webp", "imagenes/IMG_5964.webp", "imagenes/IMG_5965.webp",
    "imagenes/IMG_5966.webp", "imagenes/IMG_5967.webp", "imagenes/IMG_5968.webp", "imagenes/IMG_5969.webp", "imagenes/IMG_5970.webp",
    "imagenes/IMG_5971.webp", "imagenes/IMG_5972.webp", "imagenes/IMG_5973.webp", "imagenes/IMG_5974.webp", "imagenes/IMG_5975.webp",
    "imagenes/IMG_5976.webp", "imagenes/IMG_5977.webp", "imagenes/IMG_5978.webp", "imagenes/IMG_5979.webp", "imagenes/IMG_5980.webp",
    "imagenes/IMG_5981.webp", "imagenes/IMG_5982.webp", "imagenes/IMG_5983.webp", "imagenes/IMG_5984.webp", "imagenes/IMG_5985.webp",
    "imagenes/IMG_5986.webp", "imagenes/IMG_5987.webp", "imagenes/IMG_5988.webp", "imagenes/IMG_5989.webp", "imagenes/IMG_5990.webp",
    "imagenes/IMG_5991.webp", "imagenes/IMG_5992.webp", "imagenes/IMG_5993.webp", "imagenes/IMG_5994.webp", "imagenes/IMG_5995.webp",
    "imagenes/IMG_5996.webp", "imagenes/IMG_5997.webp", "imagenes/IMG_5998.webp", "imagenes/IMG_5999.webp", "imagenes/IMG_6000.webp",
    "imagenes/IMG_6001.webp", "imagenes/IMG_6002.webp", "imagenes/IMG_6003.webp", "imagenes/IMG_6004.webp", "imagenes/IMG_6005.webp",
    "imagenes/IMG_6006.webp", "imagenes/IMG_6007.webp", "imagenes/IMG_6008.webp", "imagenes/IMG_6009.webp", "imagenes/IMG_6010.webp",
    "imagenes/IMG_6011.webp", "imagenes/IMG_6012.webp", "imagenes/IMG_6013.webp", "imagenes/IMG_6014.webp", "imagenes/IMG_6015.webp",
    "imagenes/IMG_6016.webp", "imagenes/IMG_6017.webp", "imagenes/IMG_6018.webp", "imagenes/IMG_6019.webp", "imagenes/IMG_6020.webp",
    "imagenes/IMG_6021.webp", "imagenes/IMG_6022.webp", "imagenes/IMG_6023.webp", "imagenes/IMG_6024.webp", "imagenes/IMG_6025.webp",
    "imagenes/IMG_6026.webp", "imagenes/IMG_6027.webp", "imagenes/IMG_6028.webp", "imagenes/IMG_6029.webp", "imagenes/IMG_6030.webp",
    "imagenes/IMG_6031.webp", "imagenes/IMG_6032.webp", "imagenes/IMG_6033.webp", "imagenes/IMG_6034.webp", "imagenes/IMG_6035.webp",
    "imagenes/IMG_6036.webp", "imagenes/IMG_6037.webp", "imagenes/IMG_6038.webp", "imagenes/IMG_6039.webp", "imagenes/IMG_6040.webp",
    "imagenes/IMG_6041.webp", "imagenes/IMG_6042.webp", "imagenes/IMG_6043.webp", "imagenes/IMG_6044.webp", "imagenes/IMG_6045.webp",
    "imagenes/IMG_6046.webp", "imagenes/IMG_6047.webp", "imagenes/IMG_6048.webp", "imagenes/IMG_6049.webp", "imagenes/IMG_6050.webp",
    "imagenes/IMG_6051.webp", "imagenes/IMG_6052.webp", "imagenes/IMG_6053.webp", "imagenes/IMG_6054.webp",
    // Retratos agregados el 31-dic-2026
    "imagenes/Sonrisa infantil en vestido fucsia-1.webp",
    "imagenes/Sonrisa fucsia en el parque-2.webp",
    "imagenes/Retrato sonriente con vestido fucsia-3.webp",
    "imagenes/Abrazo fucsia en el parque-4.webp",
    "imagenes/Quinceañera y niña en el parque-5.webp",
    "imagenes/Niña sonriente en vestido fucsia-6.webp",
    "imagenes/Quinceañera fucsia con ramo en parque-7.webp",
    "imagenes/Quinceañera en vestido fucsia bajo el cielo-8.webp",
    "imagenes/Pequeña con vestido fucsia en el parque.webp",
    "imagenes/Niña con rosa blanca en jardín-1.webp",
    "imagenes/Niña de fucsia mirando al cielo-2.webp",
    "imagenes/Retrato de niña con rizos al atardecer-3.webp",
    "imagenes/Niña y mariposa bajo el árbol-4.webp",
    "imagenes/Quinceañera y niña comparten un ramo-5.webp",
    "imagenes/Quinceañera y niña de la mano-6.webp",
    "imagenes/Beso tierno entre quinceañera y niña-7.webp",
    "imagenes/Sonrisas fucsias bajo el cielo pastel-8.webp",
    "imagenes/Quinceañera fucsia mirando sobre el hombro-9.webp",
    "imagenes/Quinceañera de fucsia en el jardín-10.webp",
];
// Orden en pantalla: primero las editadas (sin nombre de cámara tipo IMG_5741), luego las de sesión.
// La posición en `photos` no cambia, por eso las selecciones guardadas no se cruzan.
const esDeCamara = p => /\/[A-Z0-9_]{3,4}\d{4,5}\.webp$/.test(p);
const ORDEN = [
    ...[...photos.keys()].filter(i => !esDeCamara(photos[i])),
    ...[...photos.keys()].filter(i => esDeCamara(photos[i])),
];
// Thumbnail helper: usa thumb/ en grid para ahorrar RAM en moviles
function getThumbPath(fullPath) {
    return fullPath.replace('imagenes/', 'imagenes/thumb/');
}


// ── Configuración del evento ──
const CONFIG = {
    slug:               'xv-y-3-anos-yosselin-ariana',
    nombre:             (window.EVENT_CONFIG && window.EVENT_CONFIG.nombre)             || 'Yosselin & Ariana',
    telefono:           (window.EVENT_CONFIG && window.EVENT_CONFIG.telefono)           || '',
    fechaEvento:        (window.EVENT_CONFIG && window.EVENT_CONFIG.fechaEvento)        || new Date(2027, 0, 9, 17, 0, 0),
    limiteAmpliacion:   1,
    limiteImpresion:    150,
    limiteInvitacion:   null,
    costoFotoAdicional: (window.EVENT_CONFIG && window.EVENT_CONFIG.costoFotoAdicional) || 15,
};

const STORAGE_KEY = 'xv_y_3_anos_yosselin_ariana_photo_selections';
const KEY_FILTER   = 'xv_filter';
const KEY_SCROLL   = 'xv_scroll';
const KEY_LAST     = 'xv_last_photo';
const LIMITES = {
    ampliacion: CONFIG.limiteAmpliacion,
    impresion: CONFIG.limiteImpresion,
    invitacion: CONFIG.limiteInvitacion
};
const COSTO_FOTO_ADICIONAL = CONFIG.costoFotoAdicional;

let photoSelections = {};
let currentPhotoIndex = null;
let currentFilter = 'all';
let touchStartX = 0;
let touchStartY = 0;
let scrollPositionBeforeModal = 0;
let scrollSaveTimer = null;
let modalOpen = false;

// ========================================
// LOCAL STORAGE FUNCTIONS
// ========================================
function loadSelections() {
    try {
        photoSelections = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch(e) { photoSelections = {}; }
}

function saveSelections() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(photoSelections));
    } catch(e) {
        showToast('Error al guardar. Verifica el espacio del navegador.', 'error');
    }
}

// Guarda lo marcado en el modal; solo escribe en Supabase si algo cambió
function guardarFotoActual() {
    const idx = currentPhotoIndex;
    const antes = photoSelections[idx] || {};
    const sel = {};
    document.querySelectorAll('.option-btn').forEach(btn => {
        sel[btn.dataset.category] = btn.classList.contains('selected');
    });
    if (Object.keys(sel).every(k => !!antes[k] === sel[k])) return;

    if (Object.values(sel).some(Boolean)) {
        photoSelections[idx] = sel;
        window.sbSaveSelection(idx, sel);
    } else {
        delete photoSelections[idx];
        window.sbDeleteSelection(idx);
    }
    saveSelections();
    updateCard(idx);
    updateStats();
    updateFilterButtons();
}

function swipeSaveAndNext() {
    if (currentPhotoIndex === null) return;
    navigatePhoto('next');
    showToast('Guardado ✓', 'success');
}

function swipeClearAndNext() {
    if (currentPhotoIndex === null) return;
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    navigatePhoto('next');
    showToast('Selección quitada', 'success');
}

async function clearAllSelections() {
    if (confirm('¿Estás seguro de que quieres borrar TODAS las selecciones? Esta acción no se puede deshacer.')) {
        await window.sbDeleteAll();
        photoSelections = {};
        try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
        renderGallery();
        setupLazyLoad();
        updateStats();
        updateFilterButtons();
        showToast('Todas las selecciones han sido eliminadas', 'success');
    }
}

// ========================================
// STATS FUNCTIONS
// ========================================
function getStats() {
    const stats = {
        ampliacion: 0,
        impresion: 0,
        invitacion: 0,
        descartada: 0,
        sinClasificar: photos.length
    };

    Object.values(photoSelections).forEach(selection => {
        if (selection.ampliacion) stats.ampliacion++;
        if (selection.impresion) stats.impresion++;
        if (selection.invitacion) stats.invitacion++;
        if (selection.descartada) stats.descartada++;
    });

    stats.sinClasificar = photos.length - Object.keys(photoSelections).length;

    return stats;
}

function updateStats() {
    const stats = getStats();

    document.getElementById('countAmpliacion').textContent = `${stats.ampliacion}/${LIMITES.ampliacion}`;
    document.querySelector('.stat-card.ampliacion').style.backgroundColor =
        stats.ampliacion > LIMITES.ampliacion ? 'rgba(255, 152, 0, 0.25)' : '';
    document.getElementById('countImpresion').textContent =
        LIMITES.impresion ? `${stats.impresion}/${LIMITES.impresion}` : stats.impresion;
    document.getElementById('countInvitacion').textContent = stats.invitacion;
    document.getElementById('countDescartada').textContent = stats.descartada;
    document.getElementById('countSinClasificar').textContent = stats.sinClasificar;

    const fotosAdicionales = Math.max(0, stats.impresion - LIMITES.impresion);
    const costoExtra = fotosAdicionales * COSTO_FOTO_ADICIONAL;

    const extraCostDisplay = document.getElementById('extraCostDisplay');
    if (extraCostDisplay) {
        if (fotosAdicionales > 0) {
            extraCostDisplay.style.display = 'block';
            document.getElementById('extraCostAmount').textContent = `$${costoExtra} MXN`;
            document.getElementById('extraCostDetail').textContent = `${fotosAdicionales} foto${fotosAdicionales > 1 ? 's' : ''} adicional${fotosAdicionales > 1 ? 'es' : ''} x $${COSTO_FOTO_ADICIONAL}`;
        } else {
            extraCostDisplay.style.display = 'none';
        }
    }

    const impresionCard = document.querySelector('.stat-card.impresion');

    if (impresionCard) {
        if (stats.impresion > LIMITES.impresion) {
            impresionCard.style.borderColor = '#ff9800';
            impresionCard.style.backgroundColor = 'rgba(255, 152, 0, 0.1)';
        } else if (stats.impresion === LIMITES.impresion) {
            impresionCard.style.borderColor = '#4caf50';
            impresionCard.style.backgroundColor = 'rgba(76, 175, 80, 0.1)';
        } else {
            impresionCard.style.borderColor = '';
            impresionCard.style.backgroundColor = '';
        }
    }
}

// ========================================
// GALLERY FUNCTIONS
// ========================================
function renderGallery() {
    const grid = document.getElementById('photosGrid');
    if (!grid) return;

    grid.innerHTML = '';

    if (photos.length === 0) {
        grid.innerHTML = '<div class="no-photos-message">Las fotos estarán disponibles después del evento (9 de enero de 2027)</div>';
        return;
    }

    ORDEN.forEach(index => {
        const photo = photos[index];
        const selection = photoSelections[index] || {};
        const hasAny = selection.ampliacion || selection.impresion || selection.invitacion || selection.descartada;

        const card = document.createElement('div');
        card.className = 'photo-card';
        card.dataset.index = index;

        if (selection.descartada) {
            card.classList.add('has-descartada');
        } else {
            const categories = [];
            if (selection.ampliacion) categories.push('ampliacion');
            if (selection.impresion) categories.push('impresion');
            if (selection.invitacion) categories.push('invitacion');

            if (categories.length > 1) {
                card.classList.add('has-multiple');
            } else if (categories.length === 1) {
                card.classList.add(`has-${categories[0]}`);
            }
        }

        let badgesHTML = '';
        if (hasAny) {
            badgesHTML = '<div class="photo-badges">';
            if (selection.ampliacion) badgesHTML += '<span class="badge badge-ampliacion">🖼️ Ampliación</span>';
            if (selection.impresion) badgesHTML += '<span class="badge badge-impresion">📸 Impresión</span>';
            if (selection.invitacion) badgesHTML += '<span class="badge badge-invitacion">💌 Invitación</span>';
            if (selection.descartada) badgesHTML += '<span class="badge badge-descartada">❌ Descartada</span>';
            badgesHTML += '</div>';
        }

        const displayNumber = `Foto ${index + 1}`;
        const mediaHTML = `
            <div class="photo-image-container">
                <img data-src="${getThumbPath(photo)}" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'/%3E" alt="${displayNumber}" class="lazy-img">
            </div>
        `;

        card.innerHTML = `
            ${mediaHTML}
            <div class="photo-number">${displayNumber}</div>
            ${badgesHTML}
        `;

        card.addEventListener('click', () => openModal(index));
        grid.appendChild(card);
    });

    applyFilter();
}

// ========================================
// LAZY LOADER CON COLA (máx 4 concurrentes — evita throttle de GitHub en iOS)
// ========================================
let lazyObserver = null;
let lazyQueue = [];
let lazyActive = 0;
const LAZY_MAX = 4;

function lazyLoadNext() {
    while (lazyActive < LAZY_MAX && lazyQueue.length > 0) {
        const img = lazyQueue.shift();
        if (!img.dataset.src || img.classList.contains('lazy-loaded')) continue;
        lazyActive++;
        img.onload = img.onerror = () => { lazyActive--; lazyLoadNext(); };
        img.src = img.dataset.src;
        img.classList.add('lazy-loaded');
    }
}

function setupLazyLoad() {
    if (lazyObserver) lazyObserver.disconnect();
    lazyQueue = [];
    lazyActive = 0;

    lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                lazyObserver.unobserve(img);
                if (!img.classList.contains('lazy-loaded')) {
                    lazyQueue.push(img);
                    lazyLoadNext();
                }
            }
        });
    }, { rootMargin: '300px 0px' });

    document.querySelectorAll('img.lazy-img:not(.lazy-loaded)').forEach(img => {
        lazyObserver.observe(img);
    });
}

// ========================================
// FILTER FUNCTIONS
// ========================================
function applyFilter() {
    const cards = document.querySelectorAll('.photo-card');

    cards.forEach(card => {
        const index = parseInt(card.dataset.index);
        const selection = photoSelections[index] || {};
        let show = false;

        switch (currentFilter) {
            case 'all':
                show = true;
                break;
            case 'ampliacion':
                show = selection.ampliacion === true;
                break;
            case 'impresion':
                show = selection.impresion === true;
                break;
            case 'invitacion':
                show = selection.invitacion === true;
                break;
            case 'descartada':
                show = selection.descartada === true;
                break;
            case 'sin-clasificar':
                show = !selection.ampliacion && !selection.impresion && !selection.invitacion && !selection.descartada;
                break;
        }

        card.classList.toggle('hidden', !show);
    });
}

function setFilter(filter) {
    currentFilter = filter;
    applyFilter();

    document.querySelectorAll('.btn-filter').forEach(btn => {
        btn.classList.remove('active');
    });

    const activeBtn = document.querySelector(`[data-filter="${filter}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    try { localStorage.setItem(KEY_FILTER, filter); } catch (e) {}
}

function updateFilterButtons() {
    const stats = getStats();

    const btnAll = document.getElementById('btnFilterAll');
    const btnImpresion = document.getElementById('btnFilterImpresion');
    const btnInvitacion = document.getElementById('btnFilterInvitacion');
    const btnDescartada = document.getElementById('btnFilterDescartada');
    const btnSinClasificar = document.getElementById('btnFilterSinClasificar');

    if (btnAll) btnAll.textContent = `Todas (${photos.length})`;
    const btnAmpliacion = document.getElementById('btnFilterAmpliacion');
    if (btnAmpliacion) btnAmpliacion.textContent = `Ampliación (${stats.ampliacion})`;
    if (btnImpresion) btnImpresion.textContent = `Impresión (${stats.impresion})`;
    if (btnInvitacion) btnInvitacion.textContent = `Invitación (${stats.invitacion})`;
    if (btnDescartada) btnDescartada.textContent = `Descartadas (${stats.descartada})`;
    if (btnSinClasificar) btnSinClasificar.textContent = `Sin Clasificar (${stats.sinClasificar})`;
}

// ========================================
// MODAL FUNCTIONS
// ========================================
function openModal(index) {
    currentPhotoIndex = index;
    try { localStorage.setItem(KEY_LAST, index); } catch (e) {}
    const modal = document.getElementById('photoModal');
    const modalImageContainer = document.querySelector('.modal-image-container');
    const modalPhotoNumber = document.getElementById('modalPhotoNumber');

    const photo = photos[index];
    const displayNumber = `Foto ${index + 1}`;

    modalPhotoNumber.textContent = displayNumber;

    document.getElementById('modalImage').src = photo;
    document.getElementById('modalImage').alt = displayNumber;

    const selection = photoSelections[index] || {};

    document.querySelectorAll('.option-btn').forEach(btn => {
        const category = btn.dataset.category;
        btn.classList.toggle('selected', selection[category] === true);
    });

    modal.classList.add('active');
    updateNavigationButtons();

    modalOpen = true;
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('photoModal');
    modal.classList.remove('active');

    document.body.style.overflow = '';
    modalOpen = false;

    currentPhotoIndex = null;
}

// ========================================
// NAVIGATION FUNCTIONS
// ========================================
function navigatePhoto(direction) {
    if (currentPhotoIndex === null) return;

    const paso = direction === 'next' ? 1 : -1;
    const newIndex = ORDEN[(ORDEN.indexOf(currentPhotoIndex) + paso + ORDEN.length) % ORDEN.length];

    guardarFotoActual();
    openModal(newIndex);
}

function updateNavigationButtons() {
    const btnPrev = document.getElementById("btnPrevPhoto");
    const btnNext = document.getElementById("btnNextPhoto");

    if (btnPrev && btnNext) {
        btnPrev.disabled = false;
        btnNext.disabled = false;
    }
}

function updateCard(index) {
    const card = document.querySelector(`.photo-card[data-index="${index}"]`);
    if (!card) return;

    const selection = photoSelections[index] || {};
    const hasAny = selection.ampliacion || selection.impresion || selection.invitacion || selection.descartada;

    // Recalcular clases de color
    card.className = 'photo-card';
    if (selection.descartada) {
        card.classList.add('has-descartada');
    } else {
        const cats = [];
        if (selection.ampliacion) cats.push('ampliacion');
        if (selection.impresion) cats.push('impresion');
        if (selection.invitacion) cats.push('invitacion');
        if (cats.length > 1) card.classList.add('has-multiple');
        else if (cats.length === 1) card.classList.add(`has-${cats[0]}`);
    }

    // Actualizar badges sin tocar el <img>
    const existing = card.querySelector('.photo-badges');
    if (existing) existing.remove();
    if (hasAny) {
        const badges = document.createElement('div');
        badges.className = 'photo-badges';
        if (selection.ampliacion) badges.innerHTML += '<span class="badge badge-ampliacion">🖼️ Ampliación</span>';
        if (selection.impresion) badges.innerHTML += '<span class="badge badge-impresion">📸 Impresión</span>';
        if (selection.invitacion) badges.innerHTML += '<span class="badge badge-invitacion">💌 Invitación</span>';
        if (selection.descartada) badges.innerHTML += '<span class="badge badge-descartada">❌ Descartada</span>';
        card.appendChild(badges);
    }

    // Aplicar filtro actual
    let show = false;
    switch (currentFilter) {
        case 'all': show = true; break;
        case 'ampliacion': show = selection.ampliacion === true; break;
        case 'impresion': show = selection.impresion === true; break;
        case 'invitacion': show = selection.invitacion === true; break;
        case 'descartada': show = selection.descartada === true; break;
        case 'sin-clasificar': show = !selection.ampliacion && !selection.impresion && !selection.invitacion && !selection.descartada; break;
    }
    card.classList.toggle('hidden', !show);
}

function saveModalSelection() {
    if (currentPhotoIndex === null) return;
    guardarFotoActual();
    closeModal();
    showToast('Selección guardada correctamente', 'success');
}

// ========================================
// EXPORT FUNCTIONS
// ========================================
function exportToJSON() {
    const stats = getStats();
    const fotosAdicionales = Math.max(0, stats.impresion - LIMITES.impresion);
    const costoExtra = fotosAdicionales * COSTO_FOTO_ADICIONAL;

    const exportData = {
        evento: 'XV Años Yosselin & 3 Años Ariana',
        fecha_exportacion: new Date().toISOString(),
        total_fotos: photos.length,
        estadisticas: stats,
        fotos_incluidas: LIMITES.impresion,
        fotos_adicionales: fotosAdicionales,
        costo_adicional: costoExtra,
        selecciones: []
    };

    photos.forEach((photo, index) => {
        const selection = photoSelections[index];
        if (selection && (selection.ampliacion || selection.impresion || selection.invitacion || selection.descartada)) {
            exportData.selecciones.push({
                numero_foto: index + 1,
                archivo: photo,
                ampliacion: selection.ampliacion || false,
                impresion: selection.impresion || false,
                invitacion: selection.invitacion || false,
                descartada: selection.descartada || false
            });
        }
    });

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `seleccion-fotos-yosselin-ariana-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    showToast('Reporte descargado correctamente', 'success');
}

function generateTextSummary() {
    const stats = getStats();
    const fotosAdicionales = Math.max(0, stats.impresion - LIMITES.impresion);
    const costoExtra = fotosAdicionales * COSTO_FOTO_ADICIONAL;

    let summary = '🎉 SELECCIÓN DE FOTOS - XV AÑOS YOSSELIN & 3 AÑOS ARIANA\n';
    summary += '═══════════════════════════════════════════════════\n\n';
    summary += `📋 SEGÚN CONTRATO:\n`;
    summary += `   🖼️ Ampliación con marco: ${LIMITES.ampliacion} foto\n`;
    summary += `   📸 Impresión incluida: ${LIMITES.impresion} fotos\n\n`;
    summary += `📊 RESUMEN ACTUAL:\n`;
    summary += `   Total de fotos disponibles: ${photos.length}\n`;
    summary += `   🖼️ Para ampliación: ${stats.ampliacion}/${LIMITES.ampliacion}\n`;
    summary += `   📸 Para impresión: ${stats.impresion}/${LIMITES.impresion} ${stats.impresion === LIMITES.impresion ? '✓' : stats.impresion > LIMITES.impresion ? '⚠️ ADICIONALES' : '⚠️ FALTA'}\n`;
    summary += `   💌 Para invitación: ${stats.invitacion}\n`;
    summary += `   ❌ Descartadas: ${stats.descartada}\n`;
    summary += `   ⭕ Sin clasificar: ${stats.sinClasificar}\n\n`;

    if (fotosAdicionales > 0) {
        summary += `💰 COSTO ADICIONAL:\n`;
        summary += `   Fotos adicionales: ${fotosAdicionales}\n`;
        summary += `   Costo por foto: $${COSTO_FOTO_ADICIONAL} MXN\n`;
        summary += `   TOTAL ADICIONAL: $${costoExtra} MXN\n\n`;
    }

    summary += `\n📅 Generado el: ${new Date().toLocaleString('es-MX')}\n`;

    return summary;
}

function copyToClipboard() {
    const summary = generateTextSummary();

    navigator.clipboard.writeText(summary).then(() => {
        showToast('Resumen copiado al portapapeles', 'success');
    }).catch(() => {
        showToast('No se pudo copiar. Selecciona el texto manualmente.', 'error');
    });
}

// ========================================
// TOAST NOTIFICATION
// ========================================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast ${type}`;

    setTimeout(() => {
        toast.classList.add('show');
    }, 100);

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========================================
// EVENT LISTENERS
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    loadSelections();
    renderGallery();
    setupLazyLoad();
    updateStats();
    updateFilterButtons();

    // Restaurar filtro y scroll de la sesión anterior
    const savedFilter = localStorage.getItem(KEY_FILTER);
    if (savedFilter) setFilter(savedFilter);
    const savedScroll = parseInt(localStorage.getItem(KEY_SCROLL) || '0');
    if (savedScroll > 0) {
        requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, savedScroll)));
    }

    // Filter buttons
    const btnFilterAll = document.getElementById('btnFilterAll');
    const btnFilterImpresion = document.getElementById('btnFilterImpresion');
    const btnFilterInvitacion = document.getElementById('btnFilterInvitacion');
    const btnFilterDescartada = document.getElementById('btnFilterDescartada');
    const btnFilterSinClasificar = document.getElementById('btnFilterSinClasificar');

    if (btnFilterAll) btnFilterAll.addEventListener('click', () => setFilter('all'));
    document.getElementById('btnFilterAmpliacion')?.addEventListener('click', () => setFilter('ampliacion'));
    if (btnFilterImpresion) btnFilterImpresion.addEventListener('click', () => setFilter('impresion'));
    if (btnFilterInvitacion) btnFilterInvitacion.addEventListener('click', () => setFilter('invitacion'));
    if (btnFilterDescartada) btnFilterDescartada.addEventListener('click', () => setFilter('descartada'));
    if (btnFilterSinClasificar) btnFilterSinClasificar.addEventListener('click', () => setFilter('sin-clasificar'));

    // Action buttons
    const btnExport = document.getElementById('btnExport');
    const btnShare = document.getElementById('btnShare');
    const btnClear = document.getElementById('btnClear');

    if (btnExport) btnExport.addEventListener('click', exportToJSON);
    if (btnShare) btnShare.addEventListener('click', copyToClipboard);
    if (btnClear) btnClear.addEventListener('click', clearAllSelections);

    // Modal controls
    const modalClose = document.querySelector('.modal-close');
    const btnCancelSelection = document.getElementById('btnCancelSelection');
    const btnSaveSelection = document.getElementById('btnSaveSelection');

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (btnCancelSelection) btnCancelSelection.addEventListener('click', closeModal);
    if (btnSaveSelection) btnSaveSelection.addEventListener('click', saveModalSelection);

    // Option buttons
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('selected');
        });
    });

    // Close modal on outside click + swipe táctil para Android
    const photoModal = document.getElementById('photoModal');
    if (photoModal) {
        photoModal.addEventListener('click', (e) => {
            if (e.target.id === 'photoModal') {
                closeModal();
            }
        });

        // Swipe: derecha = guardar selección + siguiente, izquierda = quitar + siguiente
        photoModal.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        photoModal.addEventListener('touchend', (e) => {
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            const deltaY = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) swipeSaveAndNext();
                else swipeClearAndNext();
            }
        }, { passive: true });
    }

    // Navigation buttons
    const btnPrevPhoto = document.getElementById('btnPrevPhoto');
    const btnNextPhoto = document.getElementById('btnNextPhoto');

    if (btnPrevPhoto) btnPrevPhoto.addEventListener('click', () => navigatePhoto('prev'));
    if (btnNextPhoto) btnNextPhoto.addEventListener('click', () => navigatePhoto('next'));

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('photoModal');
        if (modal && modal.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeModal();
            } else if (e.key === 'Enter') {
                saveModalSelection();
            } else if (e.key === 'ArrowLeft') {
                navigatePhoto('prev');
            } else if (e.key === 'ArrowRight') {
                navigatePhoto('next');
            }
        }
    });

});

// Guardar scroll con debounce
window.addEventListener('scroll', () => {
    if (modalOpen) return;
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(() => {
        try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
    }, 300);
}, { passive: true });

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        saveSelections();
        try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
    }
});

window.addEventListener('beforeunload', () => {
    saveSelections();
    try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
});

// Registrar Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// ========================================
// DOWNLOAD FUNCTIONS
// ========================================
function downloadCurrentPhoto() {
    if (currentPhotoIndex === null) return;
    var url = photos[currentPhotoIndex];
    if (!url) return;
    var filename = 'foto-' + (currentPhotoIndex + 1) + '.jpg';
    showToast('Preparando descarga...', 'success');

    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function() {
        var canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        // Marca de agua diagonal repetida
        var wmText = 'FORO 7  \u00b7  FOTOGRAF\u00cdA Y VIDEO';
        var fontSize = Math.max(canvas.width, canvas.height) * 0.035;
        ctx.save();
        ctx.font = 'bold ' + fontSize + 'px sans-serif';
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.strokeStyle = 'rgba(0,0,0,0.18)';
        ctx.lineWidth = fontSize * 0.06;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(-Math.PI / 6);
        var textW = ctx.measureText(wmText).width;
        var spacingY = fontSize * 4;
        var spacingX = textW + fontSize * 2;
        var diag = Math.sqrt(canvas.width * canvas.width + canvas.height * canvas.height);
        for (var y = -diag; y < diag; y += spacingY) {
            for (var x = -diag; x < diag; x += spacingX) {
                ctx.strokeText(wmText, x, y);
                ctx.fillText(wmText, x, y);
            }
        }
        ctx.restore();

        canvas.toBlob(function(blob) {
            var a = document.createElement('a');
            var objUrl = URL.createObjectURL(blob);
            a.href = objUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(function() { URL.revokeObjectURL(objUrl); }, 3000);
            sbRegistrarVisita('descarga');
            showToast('Descargando ' + filename, 'success');
        }, 'image/jpeg', 0.92);
    };
    img.onerror = function() {
        // Fallback: usar la imagen ya cargada en el modal
        var modalImg = document.getElementById('modalImage');
        if (modalImg && modalImg.naturalWidth > 0) {
            var canvas = document.createElement('canvas');
            canvas.width = modalImg.naturalWidth;
            canvas.height = modalImg.naturalHeight;
            var ctx = canvas.getContext('2d');
            ctx.drawImage(modalImg, 0, 0);
            var wmText = 'FORO 7  \u00b7  FOTOGRAF\u00cdA Y VIDEO';
            var fontSize = Math.max(canvas.width, canvas.height) * 0.035;
            ctx.save();
            ctx.font = 'bold ' + fontSize + 'px sans-serif';
            ctx.fillStyle = 'rgba(255,255,255,0.3)';
            ctx.strokeStyle = 'rgba(0,0,0,0.18)';
            ctx.lineWidth = fontSize * 0.06;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(-Math.PI / 6);
            var textW = ctx.measureText(wmText).width;
            var spacingY = fontSize * 4;
            var spacingX = textW + fontSize * 2;
            var diag = Math.sqrt(canvas.width * canvas.width + canvas.height * canvas.height);
            for (var y = -diag; y < diag; y += spacingY) {
                for (var x = -diag; x < diag; x += spacingX) {
                    ctx.strokeText(wmText, x, y);
                    ctx.fillText(wmText, x, y);
                }
            }
            ctx.restore();
            canvas.toBlob(function(blob) {
                var a = document.createElement('a');
                var objUrl = URL.createObjectURL(blob);
                a.href = objUrl;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                setTimeout(function() { URL.revokeObjectURL(objUrl); }, 3000);
                sbRegistrarVisita('descarga');
                showToast('Descargando ' + filename, 'success');
            }, 'image/jpeg', 0.92);
        } else {
            window.open(url, '_blank');
            showToast('Abriendo foto...', 'success');
        }
    };
    img.src = url;
}

function downloadAndClose() {
    downloadCurrentPhoto();
    closeModal();
}

// Inyectar botones de descarga en el modal al cargar
(function injectDownloadButtons(){
    function tryInject(){
        var actions = document.querySelector('.modal-actions');
        if (!actions) return;
        if (document.getElementById('btnDownloadClose')) return;
        var btnDlClose = document.createElement('button');
        btnDlClose.id = 'btnDownloadClose';
        btnDlClose.className = 'btn';
        btnDlClose.textContent = '\u2B07 Descargar y Cerrar';
        btnDlClose.style.cssText = 'background:#6c5ce7;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-size:.85rem;margin-right:4px;';
        btnDlClose.addEventListener('click', downloadAndClose);
        var btnDl = document.createElement('button');
        btnDl.id = 'btnDownloadPhoto';
        btnDl.className = 'btn';
        btnDl.textContent = '\u2B07 JPG';
        btnDl.style.cssText = 'background:#0984e3;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-size:.85rem;margin-right:4px;';
        btnDl.addEventListener('click', downloadCurrentPhoto);
        actions.insertBefore(btnDlClose, actions.firstChild);
        actions.insertBefore(btnDl, btnDlClose);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tryInject);
    else tryInject();
})();
