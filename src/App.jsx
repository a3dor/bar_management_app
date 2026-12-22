import React, { useState, useEffect, createContext, useContext } from 'react';
import { invoke } from '@tauri-apps/api/core';
import {
    Home, ChevronLeft, ChevronRight, Settings, Menu, Plus, Trash2, Edit,
    Wine, Beer, GlassWater, ListChecks, Wrench, AlertTriangle,
    Download, X, Folder, File, BookOpenText, Check, Image as ImageIcon,
    Maximize2, Minimize2, Minus, Calculator
} from 'lucide-react';

const translations = {
    de: {
        home: "Startseite",
        bars: "Bars",
        drinks: "Drinks",
        ingredients: "Zutaten",
        glasses: "Gläser",
        equipment: "Ausrüstung",
        settings: "Einstellungen",
        theme: "Design-Schema",
        language: "Sprache",
        light: "Hell",
        dark: "Dunkel",
        pastelBlue: "Pastell Blau",
        pastelPink: "Pastell Pink",
        pastelGreen: "Pastell Grün",
        add: "Hinzufügen",
        edit: "Bearbeiten",
        delete: "Löschen",
        save: "Speichern",
        cancel: "Abbrechen",
        name: "Name",
        description: "Beschreibung",
        capacity: "Kapazität",
        image: "Bild URL",
        noImage: "Kein Bild",
        icon: "Icon",
        abv: "Alkoholgehalt (%)",
        category: "Kategorie",
        subCategory: "Unterkategorien",
        root: "Hauptverzeichnis",
        search: "Suchen...",
        amount: "Menge",
        unit: "Einheit",
        glass: "Glas",
        tags: "Tags",
        steps: "Schritte",
        labels: "Labels",
        addLabel: "Label hinzufügen",
        nonAlcoholic: "alkoholfrei",
        withAlcohol: "mit Alkohol",
        barInventory: "Bar-Inventar",
        export: "Exportieren",
        missingWarning: "Fehlende Zutaten / Ausrüstung:",
        missingIngredients: "Fehlende Zutaten",
        missingEquipment: "Fehlende Ausrüstung",
        availableDrinks: "Verfügbare Drinks",
        addDrinkToBar: "Drink zur Bar hinzufügen",
        barDrinks: "Drinks der Bar",
        exportOptions: "Export-Optionen",
        exportType: "Export-Typ",
        barMenu: "Bar-Karte",
        prepMenu: "Zubereitungskarte",
        sortByCategory: "Nach Kategorie sortieren",
        showIngredients: "Zutaten anzeigen",
        showAmount: "Gesamtmenge anzeigen",
        showImage: "Bild anzeigen",
        showDescription: "Beschreibung anzeigen",
        showAbv: "Alkoholgehalt anzeigen",
        showLabels: "Labels anzeigen",
        exportBtn: "Als PDF Exportieren",
        barCardTab: "Barkarte",
        prepCardTab: "Zubereitungskarte",
        colorScheme: "Farbschema",
        primaryColor: "Primary (Überschrift & Drink-Namen)",
        secondaryColor: "Secondary (Restlicher Text)",
        cardBgColor: "Hintergrund (Kacheln)",
        fontPrimary: "Schriftart Primary",
        fontSecondary: "Schriftart Secondary",
        backgroundImage: "Hintergrundbild (PNG/JPG/SVG)",
        extras: "Extras",
        slotTopRight: "Slot 1 (rechts oben)",
        slotBottomLeft: "Slot 2 (links unten)",
        slotBottomRight: "Slot 3 (rechts unten)",
        alcometer: "Alcometer",
        nonAlcoholicOnly: "Nur alkoholfrei",
        ingredientsNoQty: "Zutaten (ohne Menge, nach ABV, ohne feste)",
        glassSize: "Glasgröße",
        sortOrder: "Sortierung",
        sortAlphabetical: "Alphabetisch",
        sortAbv: "ABV",
        scale: "Skalierung",
        showLegend: "Legende anzeigen",
        legendShake: "shake",
        legendStir: "stir",
        legendPour: "einfüllen / auffüllen",
        legendGarnish: "Garnish",
        livePreview: "Live-Vorschau",
        empty: "Noch keine Einträge vorhanden.",
        confirmDelete: "Wirklich löschen?",
        defaultUnit: "Standardeinheit",
        unitType: "Maßeinheit",
        solid: "Fest",
        liquid: "Flüssig",
        imageUpload: "Lokales Bild hochladen",
        portrait: "Hochformat (Portrait)",
        landscape: "Querformat (Landscape)",
        orientation: "Ausrichtung",
        quit: "Beenden",
        eventCalculator: "Event-Rechner",
        selectBar: "Bar auswählen",
        calculate: "Berechnen",
        results: "Ergebnisse (Zutaten in Litern)",
        totalVisitors: "Gesamtbesucher (total_visitors)",
        nonAlcoholicVisitors: "Alkoholfreie Besucher (non_alcoholic_visitors)",
        durationHours: "Dauer in Stunden (duration_hours)",
        drinksPerPersonHour: "Drinks pro Person / Stunde (drinks_per_person_hour)",
        bufferLabel: "Puffer (%)",
        peakAmplitudeLabel: "Peak-Amplitude (%)",
        peakWidthLabel: "Peak-Breite (%)",
        peakPositionLabel: "Peak-Zeitpunkt (%)",
        drinkPopularity: "Popularität der Drinks",
        advancedSettings: "Erweiterte Einstellungen"
    },
    en: {
        home: "Home",
        bars: "Bars",
        drinks: "Drinks",
        ingredients: "Ingredients",
        glasses: "Glasses",
        equipment: "Equipment",
        settings: "Settings",
        theme: "Theme",
        language: "Language",
        light: "Light",
        dark: "Dark",
        pastelBlue: "Pastel Blue",
        pastelPink: "Pastel Pink",
        pastelGreen: "Pastel Green",
        add: "Add",
        edit: "Edit",
        delete: "Delete",
        save: "Save",
        cancel: "Cancel",
        name: "Name",
        description: "Description",
        capacity: "Capacity",
        image: "Image URL",
        noImage: "No Image",
        icon: "Icon",
        abv: "ABV (%)",
        category: "Category",
        subCategory: "Sub-Categories",
        root: "Root",
        search: "Search...",
        amount: "Amount",
        unit: "Unit",
        glass: "Glass",
        tags: "Tags",
        steps: "Steps",
        labels: "Labels",
        addLabel: "Add Label",
        nonAlcoholic: "non-alcoholic",
        withAlcohol: "alcoholic",
        barInventory: "Bar Inventory",
        export: "Export",
        missingWarning: "Missing Ingredients / Equipment:",
        missingIngredients: "Missing Ingredients",
        missingEquipment: "Missing Equipment",
        availableDrinks: "Available Drinks",
        addDrinkToBar: "Add Drink to Bar",
        barDrinks: "Bar's Drinks",
        exportOptions: "Export Options",
        exportType: "Export Type",
        barMenu: "Bar Menu",
        prepMenu: "Preparation Menu",
        sortByCategory: "Sort by Category",
        showIngredients: "Show Ingredients",
        showAmount: "Show Total Amount",
        showImage: "Show Image",
        showDescription: "Show Description",
        showAbv: "Show ABV",
        showLabels: "Show Labels",
        exportBtn: "Export as PDF",
        empty: "No entries yet.",
        confirmDelete: "Really delete?",
        defaultUnit: "Default Unit",
        unitType: "Unit Type",
        solid: "Solid",
        liquid: "Liquid",
        imageUpload: "Upload Local Image",
        portrait: "Portrait",
        landscape: "Landscape",
        orientation: "Orientation",
        quit: "Quit",
        eventCalculator: "Event Calculator",
        selectBar: "Select Bar",
        calculate: "Calculate",
        results: "Results (Ingredients in Liters)",
        totalVisitors: "Total visitors (total_visitors)",
        nonAlcoholicVisitors: "Non-alcoholic visitors (non_alcoholic_visitors)",
        durationHours: "Duration in hours (duration_hours)",
        drinksPerPersonHour: "Drinks per person / hour (drinks_per_person_hour)",
        bufferLabel: "Buffer (%)",
        peakAmplitudeLabel: "Peak amplitude (%)",
        peakWidthLabel: "Peak width (%)",
        peakPositionLabel: "Peak timing (%)",
        drinkPopularity: "Drink popularity",
        advancedSettings: "Advanced Settings"
    }
};

const ICON_OPTIONS = ['Wine', 'Beer', 'GlassWater', 'Wrench', 'ListChecks', 'Droplet', 'Flame', 'Snowflake', 'Clock'];

const DEFAULT_THEMES = {
    'default-dark': {
        isDark: true,
        colors: {
            bgPrimary: '#111827',
            bgSecondary: '#030712',
            bgSurface: '#1f2937',
            bgHover: '#374151',
            textPrimary: '#f3f4f6',
            textSecondary: '#9ca3af',
            accent: '#3b82f6',
            border: '#374151',
            danger: '#ef4444'
        }
    },
    'default-light': {
        isDark: false,
        colors: {
            bgPrimary: '#f9fafb',
            bgSecondary: '#ffffff',
            bgSurface: '#ffffff',
            bgHover: '#f3f4f6',
            textPrimary: '#111827',
            textSecondary: '#4b5563',
            accent: '#2563eb',
            border: '#e5e7eb',
            danger: '#ef4444'
        }
    }
};

const normalizeThemeEntry = (entry, fallbackColors) => {
    const rawColors = entry?.colors && typeof entry.colors === 'object' ? entry.colors : {};
    const mergedColors = { ...fallbackColors, ...rawColors };
    return {
        isDark: typeof entry?.isDark === 'boolean' ? entry.isDark : false,
        colors: mergedColors
    };
};

const buildThemesWithDefaults = (rawThemesObj = {}) => {
    const result = {};
    const baseColors = DEFAULT_THEMES['default-light'].colors;

    Object.entries(rawThemesObj || {}).forEach(([name, entry]) => {
        if (name !== 'default-dark' && name !== 'default-light') {
            result[name] = normalizeThemeEntry(entry, baseColors);
        }
    });

    result['default-dark'] = normalizeThemeEntry(DEFAULT_THEMES['default-dark'], DEFAULT_THEMES['default-dark'].colors);
    result['default-light'] = normalizeThemeEntry(DEFAULT_THEMES['default-light'], DEFAULT_THEMES['default-light'].colors);
    return result;
};
const getIconComponent = (name, props) => {
    const icons = { Wine, Beer, GlassWater, Wrench, ListChecks };
    const Comp = icons[name] || File;
    return <Comp {...props} />;
};

const AppContext = createContext();

const generateId = () => Math.random().toString(36).substr(2, 9);
const getRandomColor = () => {
    const colors = ['#f87171', '#fb923c', '#fbbf24', '#a3e635', '#34d399', '#2dd4bf', '#38bdf8', '#818cf8', '#c084fc', '#f472b6'];
    return colors[Math.floor(Math.random() * colors.length)];
};
const convertVolume = (value, fromUnit, toUnit) => {
    const num = Math.max(0, parseFloat(value) || 0);
    if (fromUnit === toUnit) {
        return toUnit === 'oz' ? Math.round(num * 10) / 10 : Math.round(num);
    }
    if (fromUnit === 'ml' && toUnit === 'oz') {
        return Math.round((num / 30) * 10) / 10;
    }
    if (fromUnit === 'oz' && toUnit === 'ml') {
        return Math.round(num * 30);
    }
    return num;
};

const calculateAmountInMl = (amount, unit) => {
    if (unit === 'Stück' || unit === 'pcs') return 0; // Feste Zutaten zählen nicht als Flüssigkeitsvolumen
    const amt = parseFloat(amount) || 0;
    if (unit === 'oz') return amt * 30;
    if (unit === 'L') return amt * 1000;
    return amt;
};

const formatCapacity = (capacity, unit) => {
    const num = Math.max(0, parseFloat(capacity) || 0);
    const rounded = unit === 'oz' ? Math.round(num * 10) / 10 : Math.round(num);
    return `${rounded} ${unit}`;
};

const isValidFraction = (val) => {
    if (val === '' || val === '0') return true;
    // Erlaubt ganze Zahlen >= 0 oder gewöhnliche Brüche wie 1/2, 2/3, 3/4 (Zähler >= 0, Nenner >= 1)
    return /^(0|[1-9]\d*)(\/[1-9]\d*)?$/.test(String(val).trim());
};

const parseFraction = (val) => {
    if (!val) return 0;
    const str = String(val).trim();
    if (str.includes('/')) {
        const [num, den] = str.split('/').map(Number);
        return den ? num / den : 0;
    }
    return parseFloat(str) || 0;
};

export default function App() {
    const [lang, setLang] = useState('de');
    const [themes, setThemes] = useState(() => buildThemesWithDefaults({}));
    const [theme, setTheme] = useState('default-dark');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [defaultUnit, setDefaultUnit] = useState('ml');
    const [isFullscreen, setIsFullscreen] = useState(false);

    const [history, setHistory] = useState([{ path: 'home', params: {} }]);
    const [historyIndex, setHistoryIndex] = useState(0);

    const [equipment, setEquipment] = useState([]);
    const [glasses, setGlasses] = useState([]);
    const [categories, setCategories] = useState({ ingredients: [], drinks: [] });
    const [ingredients, setIngredients] = useState([]);
    const [drinks, setDrinks] = useState([]);
    const [bars, setBars] = useState([]);
    const [labelColors, setLabelColors] = useState({});
    const [calculatorState, setCalculatorState] = useState(null);

    // Custom alert/confirm modal state (Replaces window.confirm)
    const [customConfirm, setCustomConfirm] = useState({ open: false, title: "", message: "", onConfirm: null });

    const [isLoaded, setIsLoaded] = useState(false);

    // 1. Daten & Themes beim Start laden (themes.json anlegen & Defaults überschreiben)
    useEffect(() => {
        Promise.all([
            invoke('load_state').catch((err) => {
                console.error(err);
                return "{}";
            }),
            invoke('load_themes').catch((err) => {
                console.error(err);
                return "{}";
            })
        ]).then(([stateData, themesData]) => {
            let parsedThemes = {};
            try {
                if (themesData && themesData !== "{}") {
                    parsedThemes = JSON.parse(themesData);
                }
            } catch (e) {
                console.error("Fehler beim Parsen von themes.json", e);
            }

            const mergedThemes = buildThemesWithDefaults(parsedThemes);
            setThemes(mergedThemes);
            invoke('save_themes', { themesJson: JSON.stringify(mergedThemes, null, 2) }).catch(console.error);

            let loadedThemeName = null;
            if (stateData && stateData !== "{}") {
                try {
                    const parsed = JSON.parse(stateData);
                    if (parsed.lang) setLang(parsed.lang);
                    if (parsed.theme) loadedThemeName = parsed.theme;
                    if (parsed.defaultUnit) setDefaultUnit(parsed.defaultUnit);
                    if (parsed.equipment) setEquipment(parsed.equipment);
                    if (parsed.glasses) setGlasses(parsed.glasses);
                    if (parsed.categories) setCategories(parsed.categories);
                    if (parsed.ingredients) setIngredients(parsed.ingredients);
                    if (parsed.drinks) setDrinks(parsed.drinks);
                    if (parsed.bars) setBars(parsed.bars);
                    if (parsed.labelColors) setLabelColors(parsed.labelColors);
                    if (parsed.calculatorState) setCalculatorState(parsed.calculatorState);
                } catch (e) {
                    console.error("Fehler beim Parsen der Speicherdaten", e);
                }
            }

            if (loadedThemeName && mergedThemes[loadedThemeName]) {
                setTheme(loadedThemeName);
            } else {
                setTheme('default-dark');
            }

            setIsLoaded(true);
        });
    }, []);

    // 2. Daten automatisch speichern, wenn sich Zustände ändern
    useEffect(() => {
        if (!isLoaded) return; // Nicht speichern, bevor die Daten geladen wurden

        const stateToSave = {
            lang, theme, defaultUnit, equipment, glasses,
            categories, ingredients, drinks, bars, labelColors, calculatorState
        };

        invoke('save_state', { stateJson: JSON.stringify(stateToSave) })
            .catch(console.error);

    }, [lang, theme, defaultUnit, equipment, glasses, categories, ingredients, drinks, bars, labelColors, calculatorState, isLoaded]);

    const t = (key) => translations[lang][key] || key;

    const navigate = (path, params = {}) => {
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push({ path, params });
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
    };
    const goBack = () => setHistoryIndex(Math.max(0, historyIndex - 1));
    const goForward = () => setHistoryIndex(Math.min(history.length - 1, historyIndex + 1));
    const currentPage = history[historyIndex];

    const activeThemeObj = themes[theme] || DEFAULT_THEMES['default-dark'];
    const activeColors = activeThemeObj.colors;
    const isActiveDark = Boolean(activeThemeObj.isDark);

    useEffect(() => {
        document.documentElement.className = isActiveDark ? 'dark' : '';
        document.documentElement.dataset.theme = theme;
        Object.entries(activeColors || {}).forEach(([key, hex]) => {
            document.documentElement.style.setProperty(`--theme-${key}`, hex);
        });
    }, [theme, activeColors, isActiveDark]);

    useEffect(() => {
        invoke('is_fullscreen')
            .then((fs) => setIsFullscreen(Boolean(fs)))
            .catch(console.error);

        const syncFullscreen = () => {
            invoke('is_fullscreen')
                .then((fs) => setIsFullscreen(Boolean(fs)))
                .catch(console.error);
        };

        window.addEventListener('resize', syncFullscreen);
        return () => window.removeEventListener('resize', syncFullscreen);
    }, []);

    const toggleFullscreen = () => {
        const nextState = !isFullscreen;
        invoke('set_fullscreen', { fullscreen: nextState })
            .then(() => setIsFullscreen(nextState))
            .catch(console.error);
    };

    const changeDefaultUnit = (newUnit) => {
        if (newUnit === defaultUnit) return;
        const oldUnit = defaultUnit;

        setGlasses(prev => prev.map(g => {
            const capacityMl = g.capacityMl !== undefined
                ? g.capacityMl
                : convertVolume(g.capacity, oldUnit, 'ml');
            const capacityOz = g.capacityOz !== undefined
                ? g.capacityOz
                : convertVolume(g.capacity, oldUnit, 'oz');

            return {
                ...g,
                capacityMl,
                capacityOz,
                capacity: newUnit === 'oz' ? capacityOz : capacityMl
            };
        }));

        setDrinks(prev => prev.map(d => ({
            ...d,
            ingredients: (d.ingredients || []).map(ingReq => {
                if (ingReq.unit === 'Stück' || ingReq.unit === 'pcs') return ingReq;
                const from = ingReq.unit === 'oz' || ingReq.unit === 'ml' ? ingReq.unit : oldUnit;
                const amountMl = ingReq.amountMl !== undefined
                    ? ingReq.amountMl
                    : convertVolume(ingReq.amount, from, 'ml');
                const amountOz = ingReq.amountOz !== undefined
                    ? ingReq.amountOz
                    : convertVolume(ingReq.amount, from, 'oz');

                return {
                    ...ingReq,
                    amountMl,
                    amountOz,
                    amount: newUnit === 'oz' ? amountOz : amountMl,
                    unit: newUnit
                };
            })
        })));

        setDefaultUnit(newUnit);
    };

    const ctx = {
        lang, setLang, theme, setTheme, themes, activeTheme: activeThemeObj, colors: activeColors, isDark: isActiveDark,
        isFullscreen, toggleFullscreen,
        t, navigate, goBack, goForward, currentPage, historyIndex, historyLength: history.length,
        equipment, setEquipment, glasses, setGlasses, categories, setCategories, ingredients, setIngredients, drinks, setDrinks,
        bars, setBars, labelColors, setLabelColors, calculatorState, setCalculatorState, defaultUnit, setDefaultUnit: changeDefaultUnit, customConfirm, setCustomConfirm
    };

    return (
        <AppContext.Provider value={ctx}>
            <div
                style={{
                    backgroundColor: activeColors.bgPrimary,
                    color: activeColors.textPrimary,
                    '--bg-primary': activeColors.bgPrimary,
                    '--bg-secondary': activeColors.bgSecondary,
                    '--bg-surface': activeColors.bgSurface,
                    '--bg-hover': activeColors.bgHover,
                    '--text-primary': activeColors.textPrimary,
                    '--text-secondary': activeColors.textSecondary,
                    '--accent': activeColors.accent,
                    '--border': activeColors.border,
                    '--danger': activeColors.danger
                }}
                className="flex flex-col h-screen w-full font-sans overflow-hidden transition-colors duration-300 relative"
            >
                {isFullscreen && (
                    <div
                        style={{
                            backgroundColor: activeColors.bgSecondary,
                            color: activeColors.textPrimary,
                            borderColor: activeColors.border
                        }}
                        className="h-12 w-full px-4 border-b flex items-center justify-between select-none shrink-0"
                    >
                        <div className="flex items-center gap-2.5">
                            <span style={{ backgroundColor: activeColors.accent }} className="w-2.5 h-2.5 rounded-full" />
                            <span className="text-sm font-bold tracking-wider uppercase">BAR BOOK</span>
                        </div>

                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() => invoke('minimize_window').catch(console.error)}
                                style={{ color: activeColors.textSecondary, fontSize: 2, }}
                                className="h-9 w-10 rounded-md flex items-center justify-center hover:opacity-80 transition-opacity"
                                title="Minimieren"
                            >
                                <Minus size={15} />
                            </button>
                            <button
                                type="button"
                                onClick={() => invoke('quit_app').catch(() => window.close())}
                                style={{ backgroundColor: activeColors.danger, color: '#ffffff', fontSize: 2, }}
                                className="h-9 w-10 rounded-md flex items-center justify-center hover:opacity-90 transition-opacity ml-1"
                                title={t('quit')}
                            >
                                <X size={15} />
                            </button>
                        </div>
                    </div>
                )}

                <div className="flex flex-1 w-full overflow-hidden">
                    <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                    <main className="flex-1 flex flex-col h-full overflow-hidden">
                        <TopBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
                        <div className="flex-1 overflow-y-auto p-6 printable-area">
                            <PageRouter />
                        </div>
                    </main>
                </div>

                {/* Schwebender runder Fullscreen-Toggle-Button unten rechts */}
                <button
                    type="button"
                    onClick={toggleFullscreen}
                    style={{
                        backgroundColor: activeColors.accent,
                        color: '#ffffff',
                        borderColor: activeColors.border,
                        fontSize: 11,
                    }}
                    title={isFullscreen ? 'Fenstermodus' : 'Vollbild'}
                    aria-label={isFullscreen ? 'Fenstermodus' : 'Vollbild'}
                    className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full border shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
                >
                    {isFullscreen ? <Minimize2 size={50} /> : <Maximize2 size={50} />}
                </button>
            </div>

            {/* Custom Confirm Modal (Safety replacement for alert/confirm) */}
            {customConfirm.open && (
                <div className="fixed inset-0 bg-black/60 z-[999] flex items-center justify-center p-4 backdrop-blur-sm">
                    <div
                        style={{ backgroundColor: activeColors.bgSurface, color: activeColors.textPrimary, borderColor: activeColors.border }}
                        className="max-w-md w-full p-6 rounded-2xl shadow-2xl border animate-in fade-in zoom-in-95 duration-150"
                    >
                        <h3 style={{ color: activeColors.danger }} className="text-xl font-bold mb-2 flex items-center gap-2">
                            <AlertTriangle size={24} /> {customConfirm.title}
                        </h3>
                        <p className="opacity-90 mb-6 text-sm">{customConfirm.message}</p>
                        <div className="flex justify-end gap-3">
                            <Button variant="ghost" onClick={() => setCustomConfirm({ open: false, title: "", message: "", onConfirm: null })}>
                                {t('cancel')}
                            </Button>
                            <Button variant="danger" onClick={() => { customConfirm.onConfirm(); setCustomConfirm({ open: false, title: "", message: "", onConfirm: null }); }}>
                                {t('delete')}
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Global CSS Inject to ensure Select Dropdowns & Theme Tokens match active JSON Theme */}
            <style>{`
        select {
          background-color: ${activeColors.bgSurface} !important;
          color: ${activeColors.textPrimary} !important;
          border-color: ${activeColors.border} !important;
        }
        select option {
          background-color: ${activeColors.bgSecondary} !important;
          color: ${activeColors.textPrimary} !important;
        }
        @media print {
          body * { visibility: hidden; }
          .print-area-wrapper, .print-area-wrapper * { visibility: visible; }
          .print-area-wrapper { position: absolute; left: 0; top: 0; width: 100%; margin: 0; padding: 20px; }
        }
      `}</style>
        </AppContext.Provider>
    );
}

const TopBar = ({ sidebarOpen, setSidebarOpen }) => {
    const { goBack, goForward, historyIndex, historyLength, navigate, colors } = useContext(AppContext);
    return (
        <header
            style={{ backgroundColor: colors.bgSecondary, borderColor: colors.border, color: colors.textPrimary }}
            className="flex items-center justify-between p-4 border-b transition-colors"
        >
            <div className="flex items-center gap-4">
                <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:opacity-80 rounded-lg transition-colors">
                    <Menu size={20} />
                </button>
                <div className="flex items-center gap-2">
                    <button onClick={goBack} disabled={historyIndex === 0} className="p-2 disabled:opacity-30 hover:opacity-80 rounded-lg transition-colors">
                        <ChevronLeft size={20} />
                    </button>
                    <button onClick={goForward} disabled={historyIndex === historyLength - 1} className="p-2 disabled:opacity-30 hover:opacity-80 rounded-lg transition-colors">
                        <ChevronRight size={20} />
                    </button>
                    <button onClick={() => navigate('home')} className="p-2 hover:opacity-80 rounded-lg transition-colors">
                        <Home size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
};

const Sidebar = ({ isOpen }) => {
    const { t, theme, setTheme, themes, colors, lang, setLang, defaultUnit, setDefaultUnit, navigate, currentPage } = useContext(AppContext);

    if (!isOpen) return null;

    const navItem = (path, icon, label) => {
        const isActive = currentPage.path === path;
        return (
            <button
                onClick={() => navigate(path)}
                style={{
                    backgroundColor: isActive ? colors.bgHover : 'transparent',
                    color: isActive ? colors.accent : colors.textPrimary
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors opacity-95 hover:opacity-100"
            >
                {icon} <span className="font-medium">{label}</span>
            </button>
        );
    };

    return (
        <div
            style={{ backgroundColor: colors.bgSecondary, borderColor: colors.border, color: colors.textPrimary }}
            className="w-64 flex flex-col border-r transition-colors"
        >
            <div style={{ color: colors.accent }} className="p-6 font-bold text-xl tracking-wider">BAR BOOK</div>

            <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                {navItem('home', <Home size={18}/>, t('home'))}
                {navItem('bars', <Wine size={18}/>, t('bars'))}
                {navItem('eventCalculator', <Calculator size={18}/>, t('eventCalculator'))}
                {navItem('drinks', <Wine size={18}/>, t('drinks'))}
                {navItem('ingredients', <ListChecks size={18}/>, t('ingredients'))}
                {navItem('glasses', <GlassWater size={18}/>, t('glasses'))}
                {navItem('equipment', <Wrench size={18}/>, t('equipment'))}
            </nav>

            <div style={{ borderColor: colors.border }} className="p-4 border-t space-y-4">
                <div className="flex items-center gap-2 text-sm opacity-85">
                    <Settings size={16} /> <span className="font-semibold">{t('settings')}</span>
                </div>

                {/* Standardeinheit Toggle Option */}
                <div>
                    <label style={{ color: colors.textSecondary }} className="text-xs block mb-1">{t('defaultUnit')}</label>
                    <div style={{ backgroundColor: colors.bgPrimary, borderColor: colors.border }} className="flex rounded-md p-0.5 border">
                        <button
                            onClick={() => setDefaultUnit('ml')}
                            style={{
                                backgroundColor: defaultUnit === 'ml' ? colors.bgSurface : 'transparent',
                                color: defaultUnit === 'ml' ? colors.accent : colors.textSecondary
                            }}
                            className={`flex-1 py-1 text-xs font-semibold rounded transition-colors ${defaultUnit === 'ml' ? 'shadow' : ''}`}
                        >
                            ml
                        </button>
                        <button
                            onClick={() => setDefaultUnit('oz')}
                            style={{
                                backgroundColor: defaultUnit === 'oz' ? colors.bgSurface : 'transparent',
                                color: defaultUnit === 'oz' ? colors.accent : colors.textSecondary
                            }}
                            className={`flex-1 py-1 text-xs font-semibold rounded transition-colors ${defaultUnit === 'oz' ? 'shadow' : ''}`}
                        >
                            oz
                        </button>
                    </div>
                </div>

                <div>
                    <label style={{ color: colors.textSecondary }} className="text-xs block mb-1">{t('theme')}</label>
                    <select value={theme} onChange={e => setTheme(e.target.value)} style={{ borderColor: colors.border }} className="w-full p-2 text-sm rounded border">
                        {Object.keys(themes || {}).map(themeName => (
                            <option key={themeName} value={themeName}>
                                {themeName}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label style={{ color: colors.textSecondary }} className="text-xs block mb-1">{t('language')}</label>
                    <select value={lang} onChange={e => setLang(e.target.value)} style={{ borderColor: colors.border }} className="w-full p-2 text-sm rounded border">
                        <option value="de">Deutsch</option>
                        <option value="en">English</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

const PageRouter = () => {
    const { currentPage } = useContext(AppContext);
    switch (currentPage.path) {
        case 'home': return <HomeView />;
        case 'equipment': return <EquipmentView />;
        case 'glasses': return <GlassesView />;
        case 'ingredients': return <NestedView type="ingredients" />;
        case 'drinks': return <NestedView type="drinks" />;
        case 'bars': return <BarsView />;
        case 'barDetail': return <BarDetailView barId={currentPage.params.id} />;
        case 'pdfExport': return <PdfExportView barId={currentPage.params.id} />;
        case 'eventCalculator': return <EventCalculatorView initialBarId={currentPage.params?.barId} />;
        default: return <HomeView />;
    }
};

const ImageUploader = ({ label, value, onChange }) => {
    const { t, colors } = useContext(AppContext);
    const handleFile = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                onChange(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="mb-4">
            <label style={{ color: colors.textSecondary }} className="block text-sm mb-1">{label}</label>
            <div className="flex gap-2 items-center">
                <input
                    type="text"
                    value={value && value.startsWith('data:') ? 'Lokal geladenes Bild' : value}
                    onChange={e => onChange(e.target.value)}
                    placeholder="https://..."
                    style={{ backgroundColor: colors.bgSurface, color: colors.textPrimary, borderColor: colors.border }}
                    className="flex-1 p-2 rounded border focus:outline-none"
                />
                <label
                    style={{ backgroundColor: colors.bgHover, color: colors.textPrimary, borderColor: colors.border }}
                    className="cursor-pointer px-3 py-2 rounded border text-sm font-semibold transition-all shrink-0 hover:opacity-90"
                >
                    {t('imageUpload')}
                    <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
                </label>
            </div>
        </div>
    );
};

// --- SHARED UI COMPONENTS ---
const Button = ({ children, onClick, variant = 'primary', icon: Icon, className = '', disabled=false }) => {
    const { colors } = useContext(AppContext);
    const base = "px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-all disabled:opacity-50 select-none shadow-sm";

    let variantStyle = {};
    let hoverClass = "";
    if (variant === 'primary') {
        variantStyle = { backgroundColor: colors.accent, color: '#ffffff' };
        hoverClass = "hover:opacity-90 hover:shadow-md";
    } else if (variant === 'danger') {
        variantStyle = { backgroundColor: colors.danger, color: '#ffffff' };
        hoverClass = "hover:opacity-90 hover:shadow-md";
    } else if (variant === 'ghost') {
        variantStyle = { backgroundColor: 'transparent', color: colors.textPrimary };
        hoverClass = "hover:opacity-80";
    }

    return (
        <button
            onClick={onClick}
            style={variantStyle}
            className={`${base} ${hoverClass} ${className}`}
            disabled={disabled}
        >
            {Icon && <Icon size={16} />}
            {children}
        </button>
    );
};

const Input = ({ label, value, onChange, type = "text", placeholder = "", multiline = false, min, step }) => {
    const { colors } = useContext(AppContext);
    const c = "w-full p-2 rounded border focus:outline-none transition-colors";
    const inputStyle = {
        backgroundColor: colors.bgSurface,
        borderColor: colors.border,
        color: colors.textPrimary
    };
    return (
        <div className="mb-4">
            {label && <label style={{ color: colors.textSecondary }} className="block text-sm mb-1">{label}</label>}
            {multiline ? (
                <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={inputStyle} className={c} rows={3} />
            ) : (
                <input type={type} min={min} step={step} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={inputStyle} className={c} />
            )}
        </div>
    );
};

const Modal = ({ title, onClose, children }) => {
    const { colors } = useContext(AppContext);
    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div
                style={{ backgroundColor: colors.bgSurface, color: colors.textPrimary, borderColor: colors.border }}
                className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl flex flex-col border animate-in zoom-in-95"
            >
                <div
                    style={{ backgroundColor: colors.bgSecondary, borderColor: colors.border }}
                    className="p-4 border-b flex justify-between items-center sticky top-0 z-10"
                >
                    <h2 className="text-lg font-bold">{title}</h2>
                    <button onClick={onClose} className="p-1 hover:opacity-80 rounded-full transition-colors"><X size={20}/></button>
                </div>
                <div className="p-6 flex-1">
                    {children}
                </div>
            </div>
        </div>
    );
};

const ListItem = ({ title, subtitle, image, icon, onEdit, onDelete, rightElement }) => {
    const { colors } = useContext(AppContext);
    return (
        <div
            style={{ backgroundColor: colors.bgSurface, borderColor: colors.border, color: colors.textPrimary }}
            className="flex items-center p-4 mb-2 rounded-lg border group transition-all shadow-sm"
        >
            <div style={{ backgroundColor: colors.bgHover }} className="w-12 h-12 rounded flex items-center justify-center overflow-hidden shrink-0">
                {image ? <img src={image} alt="" className="w-full h-full object-cover"/> : (icon ? getIconComponent(icon, {size: 24, style: { color: colors.accent }}) : <ImageIcon size={24} className="opacity-50"/>)}
            </div>
            <div className="ml-4 flex-1">
                <h4 className="font-semibold">{title}</h4>
                {subtitle && <p style={{ color: colors.textSecondary }} className="text-sm">{subtitle}</p>}
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {rightElement}
                {onEdit && <button onClick={onEdit} style={{ color: colors.accent }} className="p-2 hover:opacity-80 rounded"><Edit size={18}/></button>}
                {onDelete && <button onClick={onDelete} style={{ color: colors.danger }} className="p-2 hover:opacity-80 rounded"><Trash2 size={18}/></button>}
            </div>
        </div>
    );
};

const DrinkCard = ({ drink, onEdit, onDelete, rightElement, hasWarning = false, warningTooltip = '' }) => {
    const { labelColors, t, colors } = useContext(AppContext);
    const calculatedAbv = parseFloat(drink.calculatedAbv) || 0;
    const isAlcoholfrei = calculatedAbv === 0;

    return (
        <div
            style={{
                backgroundColor: colors.bgSurface,
                color: colors.textPrimary,
                borderColor: hasWarning ? colors.danger : colors.border
            }}
            className={`flex items-center justify-between p-4 mb-2 rounded-xl border group transition-all shadow-sm ${
                hasWarning ? 'ring-1' : ''
            }`}
        >
            <div className="flex-1">
                <h3 className="text-xl font-bold tracking-tight">{drink.name}</h3>
                <p style={{ color: colors.accent }} className="text-sm font-semibold mt-1">
                    {isAlcoholfrei ? t('nonAlcoholic') : `${calculatedAbv}% ABV`}
                </p>
            </div>
            <div className="flex flex-col items-end gap-2">
                <div className="flex flex-wrap gap-1 max-w-[220px] justify-end">
                    {drink.labels?.map(lbl => (
                        <span
                            key={lbl}
                            style={{ backgroundColor: labelColors[lbl] || colors.accent }}
                            className="px-2.5 py-1 rounded-full text-[11px] font-bold text-white uppercase tracking-wider"
                        >
              {lbl}
            </span>
                    ))}
                </div>
                <div className="flex items-center gap-2">
                    {hasWarning && (
                        <span
                            title={warningTooltip}
                            style={{ color: colors.danger }}
                            className="inline-flex items-center justify-center cursor-help"
                        >
                            <AlertTriangle size={20} />
                        </span>
                    )}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {rightElement}
                        {onEdit && (
                            <button onClick={onEdit} style={{ color: colors.accent }} className="p-1.5 hover:opacity-80 rounded transition-all">
                                <Edit size={16}/>
                            </button>
                        )}
                        {onDelete && (
                            <button onClick={onDelete} style={{ color: colors.danger }} className="p-1.5 hover:opacity-80 rounded transition-all">
                                <Trash2 size={16}/>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const HomeView = () => {
    const { t, navigate, colors } = useContext(AppContext);

    const Panel = ({ title, icon: Icon, path }) => (
        <button
            onClick={() => navigate(path)}
            style={{ backgroundColor: colors.bgSurface, color: colors.textPrimary, borderColor: colors.border }}
            className="p-8 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all hover:scale-105 shadow-lg border"
        >
            <Icon size={48} style={{ color: colors.accent }} />
            <h2 className="text-xl font-bold tracking-wide">{title}</h2>
        </button>
    );

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-center sm:text-left">{t('home')}</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Panel title={t('bars')} icon={BookOpenText} path="bars" />
                <Panel title={t('drinks')} icon={Wine} path="drinks" />
                <Panel title={t('ingredients')} icon={ListChecks} path="ingredients" />
                <Panel title={t('glasses')} icon={GlassWater} path="glasses" />
                <Panel title={t('equipment')} icon={Wrench} path="equipment" />
                <Panel title={t('eventCalculator')} icon={Calculator} path="eventCalculator" />
            </div>
        </div>
    );
};

const EquipmentView = () => {
    const { t, equipment, setEquipment } = useContext(AppContext);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    const [form, setForm] = useState({ name: '', description: '', image: '' });

    const openModal = (item = null) => {
        setEditingItem(item);
        setForm(item ? { ...item } : { name: '', description: '', image: '' });
        setIsModalOpen(true);
    };

    const handleSave = () => {
        if (!form.name) return;
        if (editingItem) {
            setEquipment(equipment.map(e => e.id === editingItem.id ? { ...form, id: e.id } : e));
        } else {
            setEquipment([...equipment, { ...form, id: generateId() }]);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">{t('equipment')}</h1>
                <Button onClick={() => openModal()} icon={Plus}>{t('add')}</Button>
            </div>

            {equipment.length === 0 && <p className="opacity-50">{t('empty')}</p>}
            {equipment.map(item => (
                <ListItem
                    key={item.id} title={item.name} subtitle={item.description} image={item.image}
                    onEdit={() => openModal(item)} onDelete={() => setEquipment(equipment.filter(e => e.id !== item.id))}
                />
            ))}

            {isModalOpen && (
                <Modal title={editingItem ? t('edit') : t('add')} onClose={() => setIsModalOpen(false)}>
                    <Input label={`${t('name')} *`} value={form.name} onChange={v => setForm({...form, name: v})} />
                    <Input label={t('description')} value={form.description} onChange={v => setForm({...form, description: v})} multiline />
                    <ImageUploader label={t('image')} value={form.image} onChange={v => setForm({...form, image: v})} />
                    <div className="flex justify-end gap-2 mt-6">
                        <Button variant="ghost" onClick={() => setIsModalOpen(false)}>{t('cancel')}</Button>
                        <Button onClick={handleSave}>{t('save')}</Button>
                    </div>
                </Modal>
            )}
        </div>
    );
};

const GlassesView = () => {
    const { t, glasses, setGlasses, defaultUnit } = useContext(AppContext);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [form, setForm] = useState({ name: '', capacity: 0, description: '', image: '' });

    const openModal = (item = null) => {
        setEditingItem(item);
        setForm(item ? { ...item, capacity: parseFloat(item.capacity) || 0 } : { name: '', capacity: 0, description: '', image: '' });
        setIsModalOpen(true);
    };

    const handleSave = () => {
        const cap = Math.max(0, parseFloat(form.capacity) || 0);
        if (!form.name) return;
        const capacityMl = defaultUnit === 'ml' ? Math.round(cap) : convertVolume(cap, 'oz', 'ml');
        const capacityOz = defaultUnit === 'oz' ? Math.round(cap * 10) / 10 : convertVolume(cap, 'ml', 'oz');
        const payload = {
            ...form,
            capacity: defaultUnit === 'oz' ? capacityOz : capacityMl,
            capacityMl,
            capacityOz
        };
        if (editingItem) {
            setGlasses(glasses.map(e => e.id === editingItem.id ? { ...payload, id: e.id } : e));
        } else {
            setGlasses([...glasses, { ...payload, id: generateId() }]);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">{t('glasses')}</h1>
                <Button onClick={() => openModal()} icon={Plus}>{t('add')}</Button>
            </div>

            {glasses.length === 0 && <p className="opacity-50">{t('empty')}</p>}
            {glasses.map(item => (
                <ListItem
                    key={item.id}
                    title={item.name}
                    subtitle={item.description === '' ? `${formatCapacity(item.capacity, defaultUnit)}` : `${formatCapacity(item.capacity, defaultUnit)} | ${item.description}`}
                    image={item.image}
                    onEdit={() => openModal(item)}
                    onDelete={() => setGlasses(glasses.filter(e => e.id !== item.id))}
                />
            ))}

            {isModalOpen && (
                <Modal title={editingItem ? t('edit') : t('add')} onClose={() => setIsModalOpen(false)}>
                    <Input label={`${t('name')} *`} value={form.name} onChange={v => setForm({...form, name: v})} />
                    <Input
                        type="number"
                        min="0"
                        step={defaultUnit === 'oz' ? '0.1' : '1'}
                        label={`${t('capacity')} (${defaultUnit}) *`}
                        value={form.capacity}
                        onChange={v => {
                            const raw = Math.max(0, parseFloat(v) || 0);
                            const rounded = defaultUnit === 'oz' ? Math.round(raw * 10) / 10 : Math.round(raw);
                            setForm({ ...form, capacity: rounded });
                        }}
                        placeholder={defaultUnit === 'oz' ? 'z.B. 10.0' : 'z.B. 300'}
                    />
                    <Input label={t('description')} value={form.description} onChange={v => setForm({...form, description: v})} multiline />
                    <ImageUploader label={t('image')} value={form.image} onChange={v => setForm({...form, image: v})} />
                    <div className="flex justify-end gap-2 mt-6">
                        <Button variant="ghost" onClick={() => setIsModalOpen(false)}>{t('cancel')}</Button>
                        <Button onClick={handleSave}>{t('save')}</Button>
                    </div>
                </Modal>
            )}
        </div>
    );
};

const NestedView = ({ type }) => {
    const { t, categories, setCategories, ingredients, setIngredients, drinks, setDrinks, glasses, labelColors, setLabelColors, defaultUnit, setCustomConfirm, colors } = useContext(AppContext);
    const [currentFolderId, setCurrentFolderId] = useState(null);

    const cats = categories[type] || [];
    const currentCats = cats.filter(c => c.parentId === currentFolderId);

    const items = type === 'ingredients' ? ingredients : drinks;
    const currentItems = items.filter(i => (i.categoryId || null) === (currentFolderId || null));

    const [catModalOpen, setCatModalOpen] = useState(false);
    const [editingCat, setEditingCat] = useState(null);
    const [catForm, setCatForm] = useState({ name: '', icon: '' });
    const [catError, setCatError] = useState('');

    const [itemModalOpen, setItemModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    // Form states
    const [ingForm, setIngForm] = useState({ name: '', abv: 0, description: '', image: '', categoryId: currentFolderId, unitType: 'flüssig' });
    const [drinkForm, setDrinkForm] = useState({ name: '', description: '', image: '', categoryId: currentFolderId, ingredients: [], glassId: '', preparationSteps: [], labels: [] });

    const [newLabel, setNewLabel] = useState("");

    const breadcrumbs = [];
    let curr = currentFolderId;
    while (curr) {
        const c = cats.find(x => x.id === curr);
        if (c) { breadcrumbs.unshift(c); curr = c.parentId; }
        else break;
    }

    const saveCategory = () => {
        const trimmedName = catForm.name.trim();
        if (!trimmedName) return;

        const duplicateExists = cats.some(c =>
            (c.parentId || null) === (currentFolderId || null) &&
            c.id !== editingCat?.id &&
            c.name.trim().toLowerCase() === trimmedName.toLowerCase()
        );

        if (duplicateExists) {
            setCatError('Ein Verzeichnis mit diesem Namen existiert hier bereits.');
            return;
        }

        setCatError('');
        if (editingCat) {
            setCategories({ ...categories, [type]: cats.map(c => c.id === editingCat.id ? { ...c, ...catForm, name: trimmedName } : c) });
        } else {
            setCategories({ ...categories, [type]: [...cats, { ...catForm, name: trimmedName, id: generateId(), parentId: currentFolderId }] });
        }
        setCatModalOpen(false);
    };

    const deleteCategory = (id) => {
        setCustomConfirm({
            open: true,
            title: t('confirmDelete'),
            message: "Diese Kategorie und alle ihre Unterkategorien werden gelöscht. Enthaltene Rezepte werden ins Hauptverzeichnis verschoben.",
            onConfirm: () => {
                const idsToDelete = [id];
                let added = true;
                while(added) {
                    added = false;
                    cats.forEach(c => {
                        if (idsToDelete.includes(c.parentId) && !idsToDelete.includes(c.id)) {
                            idsToDelete.push(c.id); added = true;
                        }
                    });
                }
                const newCats = cats.filter(c => !idsToDelete.includes(c.id));
                setCategories({ ...categories, [type]: newCats });

                if (type === 'ingredients') {
                    setIngredients(ingredients.map(i => idsToDelete.includes(i.categoryId) ? { ...i, categoryId: null } : i));
                } else {
                    setDrinks(drinks.map(i => idsToDelete.includes(i.categoryId) ? { ...i, categoryId: null } : i));
                }
            }
        });
    };

    const openItemModal = (item = null) => {
        setEditingItem(item);
        if (type === 'ingredients') {
            setIngForm(item ? { ...item, unitType: item.unitType || 'flüssig' } : { name: '', abv: 0, description: '', image: '', categoryId: currentFolderId, unitType: 'flüssig' });
        } else {
            setDrinkForm(item ? { ...item, ingredients: item.ingredients || [], preparationSteps: item.preparationSteps || [], labels: item.labels || [] } :
                { name: '', description: '', image: '', categoryId: currentFolderId, ingredients: [], glassId: '', preparationSteps: [], labels: [] });
        }
        setItemModalOpen(true);
    };

    const saveItem = () => {
        if (type === 'ingredients') {
            if (!ingForm.name) return;
            const normalizedIng = {
                ...ingForm,
                abv: ingForm.unitType === 'fest' ? null : Math.max(0, parseFloat(ingForm.abv) || 0),
                categoryId: ingForm.categoryId || null
            };
            if (editingItem) setIngredients(ingredients.map(i => i.id === editingItem.id ? { ...normalizedIng, id: i.id } : i));
            else setIngredients([...ingredients, { ...normalizedIng, id: generateId() }]);
        } else {
            if (!drinkForm.name) return;

            const hasAlcohol = drinkForm.ingredients.some(ingReq => {
                const ing = ingredients.find(i => i.id === ingReq.ingredientId);
                return ing && ing.unitType !== 'fest' && parseFloat(ing.abv) > 0;
            });
            const autoTags = hasAlcohol ? [t('withAlcohol')] : [t('nonAlcoholic')];

            let totalAlcMl = 0;
            let totalMl = 0;
            drinkForm.ingredients.forEach(ingReq => {
                const ing = ingredients.find(i => i.id === ingReq.ingredientId);
                if (ing && ing.unitType !== 'fest') {
                    const ml = calculateAmountInMl(ingReq.amount, ingReq.unit);
                    totalMl += ml;
                    totalAlcMl += ml * (parseFloat(ing.abv) || 0) / 100;
                }
            });
            const calculatedAbv = totalMl > 0 ? ((totalAlcMl / totalMl) * 100).toFixed(1) : 0;

            const normalizedIngredients = (drinkForm.ingredients || []).map(ingReq => {
                const ing = ingredients.find(i => i.id === ingReq.ingredientId);
                if (ing?.unitType === 'fest' || ingReq.unit === 'Stück' || ingReq.unit === 'pcs') {
                    return { ...ingReq, unit: 'Stück' };
                }
                const amt = Math.max(0, parseFloat(ingReq.amount) || 0);
                const amountMl = defaultUnit === 'ml' ? Math.round(amt) : convertVolume(amt, 'oz', 'ml');
                const amountOz = defaultUnit === 'oz' ? Math.round(amt * 10) / 10 : convertVolume(amt, 'ml', 'oz');
                return {
                    ...ingReq,
                    amount: defaultUnit === 'oz' ? amountOz : amountMl,
                    amountMl,
                    amountOz,
                    unit: defaultUnit
                };
            });

            const finalDrink = { ...drinkForm, ingredients: normalizedIngredients, tags: autoTags, calculatedAbv };
            if (editingItem) setDrinks(drinks.map(i => i.id === editingItem.id ? { ...finalDrink, id: i.id } : i));
            else setDrinks([...drinks, { ...finalDrink, id: generateId() }]);
        }
        setItemModalOpen(false);
    };

    const deleteItem = (id) => {
        setCustomConfirm({
            open: true,
            title: t('confirmDelete'),
            message: "Dieser Eintrag wird unwiderruflich gelöscht.",
            onConfirm: () => {
                if (type === 'ingredients') setIngredients(ingredients.filter(i => i.id !== id));
                else setDrinks(drinks.filter(i => i.id !== id));
            }
        });
    };

    const addLabel = (e) => {
        e.preventDefault();
        if (!newLabel.trim()) return;
        const lbl = newLabel.trim();
        if (!drinkForm.labels.includes(lbl)) {
            setDrinkForm({...drinkForm, labels: [...drinkForm.labels, lbl]});
            if (!labelColors[lbl]) setLabelColors({...labelColors, [lbl]: getRandomColor()});
        }
        setNewLabel("");
    };
    const removeLabel = (lbl) => setDrinkForm({...drinkForm, labels: drinkForm.labels.filter(l => l !== lbl)});

    // HTML5 Drag and Drop logic
    const [draggedStepIdx, setDraggedStepIdx] = useState(null);
    const onDragStart = (e, index) => { setDraggedStepIdx(index); e.dataTransfer.effectAllowed = "move"; };
    const onDragOver = (e, index) => {
        e.preventDefault();
        if (draggedStepIdx === null || draggedStepIdx === index) return;
        const newSteps = [...drinkForm.preparationSteps];
        const draggedItem = newSteps[draggedStepIdx];
        newSteps.splice(draggedStepIdx, 1);
        newSteps.splice(index, 0, draggedItem);
        setDraggedStepIdx(index);
        setDrinkForm({...drinkForm, preparationSteps: newSteps});
    };
    const onDragEnd = () => setDraggedStepIdx(null);

    const selectedGlass = type === 'drinks' ? glasses.find(g => g.id === drinkForm.glassId) : null;
    const totalDrinkMl = type === 'drinks'
        ? (drinkForm.ingredients || []).reduce((sum, ingReq) => {
            const ing = ingredients.find(i => i.id === ingReq.ingredientId);
            if (!ing || ing.unitType === 'fest') return sum;
            return sum + calculateAmountInMl(ingReq.amount, ingReq.unit);
        }, 0)
        : 0;
    const glassCapacityMl = selectedGlass ? calculateAmountInMl(selectedGlass.capacity, defaultUnit) : 0;
    const isOverGlassCapacity = Boolean(selectedGlass && glassCapacityMl > 0 && totalDrinkMl > glassCapacityMl);

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold capitalize">{t(type)}</h1>
                <div className="flex gap-2">
                    <Button onClick={() => { setEditingCat(null); setCatForm({ name: '', icon: '' }); setCatError(''); setCatModalOpen(true); }} variant="ghost" icon={Folder}>{t('add')}</Button>
                    <Button onClick={() => openItemModal()} icon={Plus}>{t('add')}</Button>
                </div>
            </div>

            {/* Replaced breadcrumbs to use specialized Section Title & Icons */}
            <div className="flex items-center gap-2 mb-6 text-sm opacity-90 overflow-x-auto pb-2 select-none">
                <button onClick={() => setCurrentFolderId(null)} style={{ color: colors.accent }} className="hover:underline flex items-center gap-1 font-semibold">
                    {type === 'ingredients' ? <ListChecks size={14}/> : <Wine size={14}/>} {t(type)}
                </button>
                {breadcrumbs.map(b => (
                    <React.Fragment key={b.id}>
                        <ChevronRight size={14} />
                        <button onClick={() => setCurrentFolderId(b.id)} className="hover:underline flex items-center gap-1">
                            {b.icon && getIconComponent(b.icon, {size: 14})} {b.name}
                        </button>
                    </React.Fragment>
                ))}
            </div>

            {/* Categories Panel Grid */}
            {currentCats.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {currentCats.map(c => (
                        <div
                            key={c.id}
                            style={{ backgroundColor: colors.bgSurface, borderColor: colors.border, color: colors.textPrimary }}
                            className="relative group p-4 rounded-xl border cursor-pointer flex flex-col items-center gap-2 transition-all shadow-sm hover:opacity-95"
                            onClick={() => setCurrentFolderId(c.id)}
                        >
                            {c.icon ? getIconComponent(c.icon, {size: 32, style: { color: colors.accent }}) : <Folder size={32} style={{ color: colors.accent }}/>}
                            <span className="font-semibold text-center break-words w-full text-sm">{c.name}</span>
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 flex gap-1 transition-all" onClick={e => e.stopPropagation()}>
                                <button onClick={() => { setEditingCat(c); setCatForm({name: c.name, icon: c.icon}); setCatError(''); setCatModalOpen(true); }} style={{ color: colors.accent }} className="p-1 hover:opacity-80 rounded"><Edit size={14}/></button>
                                <button onClick={() => deleteCategory(c.id)} style={{ color: colors.danger }} className="p-1 hover:opacity-80 rounded"><Trash2 size={14}/></button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Items rendering */}
            <div>
                {currentItems.length === 0 && currentCats.length === 0 && <p className="opacity-50 text-center py-8">{t('empty')}</p>}
                {type === 'drinks' ? (
                    currentItems.map(drink => (
                        <DrinkCard
                            key={drink.id}
                            drink={drink}
                            onEdit={() => openItemModal(drink)}
                            onDelete={() => deleteItem(drink.id)}
                        />
                    ))
                ) : (
                    currentItems.map(item => {
                        const parentCat = cats.find(c => c.id === item.categoryId);
                        const fallbackIcon = parentCat ? parentCat.icon : '';
                        return (
                            <ListItem
                                key={item.id}
                                title={item.name}
                                subtitle={item.unitType === 'fest' ? t('') : `${item.abv ?? 0}% ABV`}
                                image={item.image} icon={fallbackIcon}
                                onEdit={() => openItemModal(item)}
                                onDelete={() => deleteItem(item.id)}
                            />
                        );
                    })
                )}
            </div>

            {/* Category Edit/Create Modal (Highlighted Selected Icons) */}
            {catModalOpen && (
                <Modal title={editingCat ? t('edit') : t('add')} onClose={() => { setCatError(''); setCatModalOpen(false); }}>
                    <Input label={`${t('name')} *`} value={catForm.name} onChange={v => { setCatForm({...catForm, name: v}); if (catError) setCatError(''); }} />
                    {catError && <p style={{ color: colors.danger }} className="text-xs -mt-2 mb-4 font-medium">{catError}</p>}
                    <div className="mb-4">
                        <label style={{ color: colors.textSecondary }} className="block text-sm mb-1">{t('icon')}</label>
                        <div className="flex flex-wrap gap-2">
                            {ICON_OPTIONS.map(ico => {
                                const isSelected = catForm.icon === ico;
                                return (
                                    <button
                                        key={ico}
                                        onClick={() => setCatForm({...catForm, icon: isSelected ? '' : ico})}
                                        style={{
                                            backgroundColor: isSelected ? colors.accent : colors.bgSurface,
                                            color: isSelected ? '#ffffff' : colors.textPrimary,
                                            borderColor: isSelected ? colors.accent : colors.border
                                        }}
                                        className={`p-2 rounded-lg border transition-all ${isSelected ? 'scale-110 shadow-lg' : 'hover:opacity-80'}`}
                                    >
                                        {getIconComponent(ico, {size: 20})}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 mt-6">
                        <Button variant="ghost" onClick={() => setCatModalOpen(false)}>{t('cancel')}</Button>
                        <Button onClick={saveCategory}>{t('save')}</Button>
                    </div>
                </Modal>
            )}

            {/* Item Modal (Mandatory fields updated & customized dropdowns) */}
            {itemModalOpen && (
                <Modal title={editingItem ? t('edit') : t('add')} onClose={() => setItemModalOpen(false)}>
                    {type === 'ingredients' ? (
                        <>
                            <Input label={`${t('name')} *`} value={ingForm.name} onChange={v => setIngForm({...ingForm, name: v})} />
                            {ingForm.unitType !== 'fest' && (
                                <Input
                                    type="number"
                                    min="0"
                                    step="0.1"
                                    label={`${t('abv')} *`}
                                    value={ingForm.abv ?? 0}
                                    onChange={v => setIngForm({...ingForm, abv: Math.max(0, parseFloat(v) || 0)})}
                                />
                            )}

                            {/* Switch für Maßeinheit (flüssig / fest) */}
                            <div className="mb-4">
                                <label style={{ color: colors.textSecondary }} className="block text-sm mb-1 font-bold">{t('unitType')} *</label>
                                <div className="flex items-center gap-3 mt-1">
                                    <span style={{ color: ingForm.unitType !== 'fest' ? colors.accent : colors.textSecondary }} className="text-sm font-semibold">
                                        {t('liquid')}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const nextType = ingForm.unitType === 'fest' ? 'flüssig' : 'fest';
                                            setIngForm({
                                                ...ingForm,
                                                unitType: nextType,
                                                abv: nextType === 'fest' ? null : (ingForm.abv ?? 0)
                                            });
                                        }}
                                        style={{ backgroundColor: ingForm.unitType === 'fest' ? colors.accent : colors.bgHover }}
                                        className="relative shrink-0 h-6 w-11 p-0 rounded-full transition-colors focus:outline-none"
                                    >
                                        <span
                                            className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                                                ingForm.unitType === 'fest' ? 'translate-x-5' : 'translate-x-0'
                                            }`}
                                        />
                                    </button>
                                    <span style={{ color: ingForm.unitType === 'fest' ? colors.accent : colors.textSecondary }} className="text-sm font-semibold">
                                        {t('solid')}
                                    </span>
                                </div>
                            </div>

                            <Input label={t('description')} value={ingForm.description} onChange={v => setIngForm({...ingForm, description: v})} multiline />
                            <ImageUploader label={t('image')} value={ingForm.image} onChange={v => setIngForm({...ingForm, image: v})} />

                            <div className="mb-4">
                                <label style={{ color: colors.textSecondary }} className="block text-sm mb-1">{t('category')}</label>
                                <select value={ingForm.categoryId || ''} onChange={e => setIngForm({...ingForm, categoryId: e.target.value || null})} style={{ borderColor: colors.border }} className="w-full p-2 rounded border">
                                    <option value="">{t('root')}</option>
                                    {cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                        </>
                    ) : (
                        <div className="space-y-6">
                            <Input label={`${t('name')} *`} value={drinkForm.name} onChange={v => setDrinkForm({...drinkForm, name: v})} />
                            <Input label={t('description')} value={drinkForm.description} onChange={v => setDrinkForm({...drinkForm, description: v})} multiline />
                            <ImageUploader label={t('image')} value={drinkForm.image} onChange={v => setDrinkForm({...drinkForm, image: v})} />

                            <div className="mb-4">
                                <label style={{ color: colors.textSecondary }} className="block text-sm mb-1">{t('category')}</label>
                                <select value={drinkForm.categoryId || ''} onChange={e => setDrinkForm({...drinkForm, categoryId: e.target.value || null})} style={{ borderColor: colors.border }} className="w-full p-2 rounded border">
                                    <option value="">{t('root')}</option>
                                    {cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>

                            <div className="mb-4">
                                <label style={{ color: colors.textSecondary }} className="block text-sm mb-1">{t('glass')}</label>
                                <select value={drinkForm.glassId || ''} onChange={e => setDrinkForm({...drinkForm, glassId: e.target.value})} style={{ borderColor: colors.border }} className="w-full p-2 rounded border">
                                    <option value="">-- {t('glass')} --</option>
                                    {glasses.map(g => <option key={g.id} value={g.id}>{g.name} ({formatCapacity(g.capacity, defaultUnit)})</option>)}
                                </select>
                            </div>

                            {/* Labels section */}
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-sm mb-1 font-bold">{t('labels')}</label>
                                <div className="flex flex-wrap gap-2 mb-2">
                                    {drinkForm.labels.map(lbl => (
                                        <span key={lbl} style={{backgroundColor: labelColors[lbl] || colors.accent}} className="px-2.5 py-1 rounded-full text-xs text-white font-semibold flex items-center gap-1 shadow-sm select-none">
                        {lbl} <X size={12} className="cursor-pointer bg-black/20 hover:bg-black/40 rounded-full" onClick={() => removeLabel(lbl)}/>
                      </span>
                                    ))}
                                </div>
                                <form onSubmit={addLabel} className="flex gap-2">
                                    <input
                                        list="label-suggestions"
                                        value={newLabel}
                                        onChange={e => setNewLabel(e.target.value)}
                                        placeholder={t('addLabel')}
                                        style={{ backgroundColor: colors.bgSurface, color: colors.textPrimary, borderColor: colors.border }}
                                        className="flex-1 p-2 rounded border focus:outline-none"
                                    />
                                    <datalist id="label-suggestions">
                                        {Object.keys(labelColors).map(l => <option key={l} value={l} />)}
                                    </datalist>
                                    <Button onClick={addLabel}>{t('add')}</Button>
                                </form>
                            </div>

                            {/* Ingredients list */}
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-sm mb-1 font-bold">{t('ingredients')}</label>
                                {drinkForm.ingredients.map((ingReq, idx) => {
                                    const selectedIng = ingredients.find(i => i.id === ingReq.ingredientId);
                                    const isFest = selectedIng?.unitType === 'fest';
                                    const currentUnit = isFest ? 'Stück' : defaultUnit;

                                    return (
                                        <div key={idx} className="flex gap-2 mb-2 items-center">
                                            <select
                                                value={ingReq.ingredientId}
                                                onChange={e => {
                                                    const newIngs = [...drinkForm.ingredients];
                                                    const newSelected = ingredients.find(i => i.id === e.target.value);
                                                    const newIsFest = newSelected?.unitType === 'fest';
                                                    newIngs[idx] = {
                                                        ...newIngs[idx],
                                                        ingredientId: e.target.value,
                                                        amount: newIsFest ? '0' : 0,
                                                        unit: newIsFest ? 'Stück' : defaultUnit
                                                    };
                                                    setDrinkForm({...drinkForm, ingredients: newIngs});
                                                }}
                                                style={{ borderColor: colors.border }}
                                                className="flex-1 p-2 rounded border"
                                            >
                                                <option value="">-- Zutat --</option>
                                                {[...ingredients].sort((a,b)=>a.name.localeCompare(b.name)).map(i => (
                                                    <option key={i.id} value={i.id}>{i.name}</option>
                                                ))}
                                            </select>

                                            {isFest ? (
                                                <input
                                                    type="text"
                                                    list="fraction-suggestions"
                                                    placeholder="z.B. 1/2"
                                                    value={ingReq.amount}
                                                    onChange={e => {
                                                        const val = e.target.value;
                                                        // Erlaubt Zwischenzustände beim Tippen (z.B. "1/") sowie gültige Brüche >= 0
                                                        if (val === '' || /^\d*(\/\d*)?$/.test(val)) {
                                                            const newIngs = [...drinkForm.ingredients];
                                                            newIngs[idx] = { ...newIngs[idx], amount: val, unit: 'Stück' };
                                                            setDrinkForm({...drinkForm, ingredients: newIngs});
                                                        }
                                                    }}
                                                    onBlur={e => {
                                                        if (!isValidFraction(e.target.value)) {
                                                            const newIngs = [...drinkForm.ingredients];
                                                            newIngs[idx] = { ...newIngs[idx], amount: '0', unit: 'Stück' };
                                                            setDrinkForm({...drinkForm, ingredients: newIngs});
                                                        }
                                                    }}
                                                    style={{ backgroundColor: colors.bgSurface, color: colors.textPrimary, borderColor: colors.border }}
                                                    className="w-24 p-2 rounded border"
                                                />
                                            ) : (
                                                <input
                                                    type="number"
                                                    min="0"
                                                    step={defaultUnit === 'oz' ? '0.1' : '1'}
                                                    placeholder="0"
                                                    value={ingReq.amount}
                                                    onChange={e => {
                                                        const raw = e.target.value;
                                                        const parsedVal = raw === ''
                                                            ? ''
                                                            : (defaultUnit === 'oz'
                                                                ? Math.round(Math.max(0, parseFloat(raw) || 0) * 10) / 10
                                                                : Math.max(0, Math.floor(Number(raw) || 0)));
                                                        const newIngs = [...drinkForm.ingredients];
                                                        newIngs[idx] = { ...newIngs[idx], amount: parsedVal, unit: defaultUnit };
                                                        setDrinkForm({...drinkForm, ingredients: newIngs});
                                                    }}
                                                    style={{ backgroundColor: colors.bgSurface, color: colors.textPrimary, borderColor: colors.border }}
                                                    className="w-24 p-2 rounded border"
                                                />
                                            )}

                                            <span
                                                style={{ backgroundColor: colors.bgHover, color: colors.textPrimary, borderColor: colors.border }}
                                                className="w-16 text-center text-sm font-semibold p-2 rounded border select-none"
                                            >
                                                {currentUnit}
                                            </span>

                                            <button
                                                onClick={() => {
                                                    const newIngs = [...drinkForm.ingredients];
                                                    newIngs.splice(idx, 1);
                                                    setDrinkForm({...drinkForm, ingredients: newIngs});
                                                }}
                                                style={{ color: colors.danger }}
                                                className="p-2 hover:opacity-80 rounded"
                                            >
                                                <Trash2 size={18}/>
                                            </button>
                                        </div>
                                    );
                                })}
                                <datalist id="fraction-suggestions">
                                    <option value="0" />
                                    <option value="1/4" />
                                    <option value="1/3" />
                                    <option value="1/2" />
                                    <option value="2/3" />
                                    <option value="3/4" />
                                    <option value="1" />
                                </datalist>
                                <Button
                                    variant="ghost"
                                    onClick={() => setDrinkForm({
                                        ...drinkForm,
                                        ingredients: [...drinkForm.ingredients, { ingredientId: '', amount: 0, unit: defaultUnit }]
                                    })}
                                    icon={Plus}
                                >
                                    {t('add')}
                                </Button>
                            </div>

                            {/* Predefined Preparation Steps */}
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-sm mb-1 font-bold">{t('steps')} *</label>
                                <div className="space-y-2 mb-4">
                                    {drinkForm.preparationSteps?.map((step, idx) => {
                                        const selectedReq = drinkForm.ingredients.find(r => r.ingredientId === step.config?.ingredientId);
                                        const selectedIng = ingredients.find(i => i.id === selectedReq?.ingredientId);
                                        const stepUnit = selectedIng?.unitType === 'fest' ? 'Stück' : (selectedReq?.unit || defaultUnit);
                                        return (
                                            <div
                                                key={step.id || idx}
                                                draggable
                                                onDragStart={(e) => onDragStart(e, idx)}
                                                onDragOver={(e) => onDragOver(e, idx)}
                                                onDragEnd={onDragEnd}
                                                style={{
                                                    backgroundColor: colors.bgSecondary,
                                                    borderColor: draggedStepIdx === idx ? colors.accent : colors.border
                                                }}
                                                className={`p-3 border rounded-lg flex flex-col gap-2 cursor-move ${draggedStepIdx === idx ? 'opacity-50' : ''}`}
                                            >
                                                <div className="flex justify-between items-center select-none">
                                                    <span
                                                        style={{ backgroundColor: colors.bgHover, color: colors.accent }}
                                                        className="font-bold text-xs tracking-wide px-2 py-0.5 rounded"
                                                    >
                                                        {step.type}
                                                    </span>
                                                    <button
                                                        onClick={() => {
                                                            const newSteps = [...drinkForm.preparationSteps];
                                                            newSteps.splice(idx, 1);
                                                            setDrinkForm({...drinkForm, preparationSteps: newSteps});
                                                        }}
                                                        style={{ color: colors.danger }}
                                                        className="hover:opacity-80 p-1 rounded"
                                                    >
                                                        <Trash2 size={16}/>
                                                    </button>
                                                </div>

                                                <div className="flex items-center gap-2 mt-1">
                                                    <select
                                                        value={step.config?.ingredientId || ''}
                                                        onChange={e => {
                                                            const newSteps = [...drinkForm.preparationSteps];
                                                            newSteps[idx].config = { ingredientId: e.target.value };
                                                            setDrinkForm({...drinkForm, preparationSteps: newSteps});
                                                        }}
                                                        style={{ borderColor: colors.border }}
                                                        className="flex-1 p-1.5 rounded border text-xs"
                                                    >
                                                        <option value="">-- Zutat auswählen --</option>
                                                        {drinkForm.ingredients.map(ingReq => {
                                                            const ing = ingredients.find(i => i.id === ingReq.ingredientId);
                                                            return ing ? (
                                                                <option key={ing.id} value={ing.id}>{ing.name}</option>
                                                            ) : null;
                                                        })}
                                                    </select>
                                                    {selectedReq && (
                                                        <span style={{ color: colors.textSecondary }} className="text-xs whitespace-nowrap">
                                                            ({selectedReq.amount} {stepUnit})
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="flex gap-2">
                                    <select id="newStepPredefinedSelect" style={{ borderColor: colors.border }} className="flex-1 p-2 rounded border">
                                        <option value="">-- Schritt hinzufügen --</option>
                                        <option value="SHAKE">SHAKE</option>
                                        <option value="STIR">STIR</option>
                                        <option value="POUR">POUR</option>
                                        <option value="GARNISH">GARNISH</option>
                                    </select>
                                    <Button
                                        variant="ghost"
                                        onClick={() => {
                                            const select = document.getElementById('newStepPredefinedSelect');
                                            if (select.value) {
                                                setDrinkForm({
                                                    ...drinkForm,
                                                    preparationSteps: [
                                                        ...(drinkForm.preparationSteps || []),
                                                        { id: generateId(), type: select.value, config: { ingredientId: '' } }
                                                    ]
                                                });
                                                select.value = "";
                                            }
                                        }}
                                    >
                                        {t('add')}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end gap-2 mt-6 items-center">
                        <Button variant="ghost" onClick={() => setItemModalOpen(false)}>{t('cancel')}</Button>
                        <div
                            className="relative group"
                            title={isOverGlassCapacity ? `Warnung: Die Kapazität des Glases (${formatCapacity(selectedGlass.capacity, defaultUnit)}) wird überschritten.` : undefined}
                        >
                            <Button
                                onClick={saveItem}
                                className={isOverGlassCapacity ? 'ring-2 ring-amber-500' : ''}
                            >
                                {isOverGlassCapacity && <AlertTriangle size={16} className="text-amber-200" />}
                                {t('save')}
                            </Button>
                            {isOverGlassCapacity && (
                                <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full right-0 mb-2 w-64 p-2 rounded-lg bg-amber-600 text-white text-xs shadow-lg z-20">
                                    Warnung: Die Gesamtmenge überschreitet die Kapazität des Glases ({formatCapacity(selectedGlass.capacity, defaultUnit)}).
                                </div>
                            )}
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
};

const BarsView = () => {
    const { t, bars, setBars, navigate, setCustomConfirm, colors } = useContext(AppContext);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBar, setEditingBar] = useState(null);
    const [form, setForm] = useState({ name: '', icon: 'Wine' });

    const openModal = (bar = null) => {
        setEditingBar(bar);
        setForm(bar ? { name: bar.name, icon: bar.icon || 'Wine' } : { name: '', icon: 'Wine' });
        setIsModalOpen(true);
    };

    const handleSave = () => {
        if (!form.name) return;
        if (editingBar) {
            setBars(bars.map(b => b.id === editingBar.id ? { ...b, name: form.name, icon: form.icon } : b));
        } else {
            setBars([...bars, { ...form, id: generateId(), ingredientIds: [], equipmentIds: [], drinkIds: [], glassIds: [] }]);
        }
        setIsModalOpen(false);
        setForm({ name: '', icon: 'Wine' });
    };

    const handleDelete = (barId) => {
        setCustomConfirm({
            open: true,
            title: t('confirmDelete'),
            message: "Diese Bar und all ihre spezifischen Inventardaten werden gelöscht.",
            onConfirm: () => {
                setBars(bars.filter(b => b.id !== barId));
            }
        });
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">{t('bars')}</h1>
                <Button onClick={() => openModal()} icon={Plus}>{t('add')}</Button>
            </div>

            {bars.length === 0 && <p className="opacity-50 text-center py-8">{t('empty')}</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bars.map(bar => (
                    <div
                        key={bar.id}
                        onClick={() => navigate('barDetail', { id: bar.id })}
                        style={{ backgroundColor: colors.bgSurface, borderColor: colors.border, color: colors.textPrimary }}
                        className="p-6 rounded-xl border cursor-pointer flex flex-col gap-4 shadow-sm transition-all group relative hover:opacity-95"
                    >
                        <div className="flex items-center gap-2">
                            {getIconComponent(bar.icon || 'Wine', { size: 32, style: { color: colors.accent } })}
                            <h3 className="text-xl font-bold">{bar.name}</h3>
                        </div>
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 flex gap-2 transition-opacity" onClick={e => e.stopPropagation()}>
                            <button onClick={() => openModal(bar)} style={{ color: colors.accent }} className="p-1.5 hover:opacity-80 rounded"><Edit size={16}/></button>
                            <button onClick={() => handleDelete(bar.id)} style={{ color: colors.danger }} className="p-1.5 hover:opacity-80 rounded"><Trash2 size={16}/></button>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <Modal title={editingBar ? t('edit') : t('add')} onClose={() => setIsModalOpen(false)}>
                    <Input label={`${t('name')} *`} value={form.name} onChange={v => setForm({...form, name: v})} />
                    <div className="mb-4">
                        <label style={{ color: colors.textSecondary }} className="block text-sm mb-1">{t('icon')}</label>
                        <div className="flex flex-wrap gap-2">
                            {ICON_OPTIONS.map(ico => {
                                const isSelected = form.icon === ico;
                                return (
                                    <button
                                        key={ico}
                                        onClick={() => setForm({...form, icon: isSelected ? '' : ico})}
                                        style={{
                                            backgroundColor: isSelected ? colors.accent : colors.bgSurface,
                                            color: isSelected ? '#ffffff' : colors.textPrimary,
                                            borderColor: isSelected ? colors.accent : colors.border
                                        }}
                                        className={`p-2 rounded-lg border transition-all ${isSelected ? 'scale-110 shadow-lg' : 'hover:opacity-80'}`}
                                    >
                                        {getIconComponent(ico, {size: 20})}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 mt-6">
                        <Button variant="ghost" onClick={() => setIsModalOpen(false)}>{t('cancel')}</Button>
                        <Button onClick={handleSave}>{t('save')}</Button>
                    </div>
                </Modal>
            )}
        </div>
    );
};

const BarDetailView = ({ barId }) => {
    const { t, bars, setBars, ingredients, equipment, glasses, drinks, colors, defaultUnit, labelColors, navigate } = useContext(AppContext);
    const bar = bars.find(b => b.id === barId);

    const [activeTab, setActiveTab] = useState('inventory');

    const [invModal, setInvModal] = useState({ open: false, type: 'ingredients' }); // ingredients, equipment, glasses
    const [searchQ, setSearchQ] = useState("");

    if (!bar) return <p className="text-center py-8">Bar not found.</p>;

    // Updated to include "glasses" selection
    const toggleInventory = (type, id) => {
        let key = 'ingredientIds';
        if (type === 'equipment') key = 'equipmentIds';
        if (type === 'glasses') key = 'glassIds';

        const list = bar[key] || [];
        const newList = list.includes(id) ? list.filter(i => i !== id) : [...list, id];
        setBars(bars.map(b => b.id === barId ? { ...b, [key]: newList } : b));
    };

    const toggleDrink = (id) => {
        const list = bar.drinkIds || [];
        const newList = list.includes(id) ? list.filter(i => i !== id) : [...list, id];
        setBars(bars.map(b => b.id === barId ? { ...b, drinkIds: newList } : b));
    };

    // Predefined checking algorithms (glasses do NOT influence capability check)
    const checkMissing = (drink) => {
        const barIngs = bar.ingredientIds || [];
        const barEq = bar.equipmentIds || [];

        const missingIng = drink.ingredients.filter(ingReq => !barIngs.includes(ingReq.ingredientId)).map(r => ingredients.find(i=>i.id === r.ingredientId)?.name || 'Unbekannt');

        // Auto inspect equipment requirements from drinks configured steps
        // Since custom preps were replaced, if drink defines steps, we check if some equipment is linked
        // In our simplified layout we check if needed tools are available if direct tools exist, currently mapped to eq checks
        return { missingIng, missingEq: [], canMake: missingIng.length === 0 };
    };

    return (
        <div className="max-w-5xl mx-auto h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-extrabold tracking-tight">{bar.name}</h1>
                <div className="flex items-center gap-2">
                    <Button onClick={() => navigate('eventCalculator', { barId: bar.id })} icon={Calculator}>{t('eventCalculator')}</Button>
                    <Button onClick={() => navigate('pdfExport', { id: bar.id })} icon={Download}>{t('export')}</Button>
                </div>
            </div>

            {/* Modern Centered Tab optik navigation */}
            <div className="flex justify-center mb-6">
                <div style={{ backgroundColor: colors.bgSecondary, borderColor: colors.border }} className="inline-flex rounded-lg p-1 border w-full max-w-md shadow-inner select-none">
                    <button
                        style={{
                            backgroundColor: activeTab === 'inventory' ? colors.bgSurface : 'transparent',
                            color: activeTab === 'inventory' ? colors.accent : colors.textSecondary
                        }}
                        className={`flex-1 py-2 px-4 rounded-md text-center font-bold text-sm transition-all ${activeTab === 'inventory' ? 'shadow' : ''}`}
                        onClick={() => setActiveTab('inventory')}
                    >
                        {t('barInventory')}
                    </button>
                    <button
                        style={{
                            backgroundColor: activeTab === 'drinks' ? colors.bgSurface : 'transparent',
                            color: activeTab === 'drinks' ? colors.accent : colors.textSecondary
                        }}
                        className={`flex-1 py-2 px-4 rounded-md text-center font-bold text-sm transition-all ${activeTab === 'drinks' ? 'shadow' : ''}`}
                        onClick={() => setActiveTab('drinks')}
                    >
                        {t('drinks')}
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto pb-10">
                {activeTab === 'inventory' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Zutaten Panel */}
                        <div style={{ backgroundColor: colors.bgSurface, borderColor: colors.border }} className="p-4 rounded-xl border shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <h2 style={{ color: colors.accent }} className="text-lg font-bold flex items-center gap-2"><ListChecks size={18}/> {t('ingredients')}</h2>
                                <Button variant="ghost" onClick={() => { setInvModal({open: true, type: 'ingredients'}); setSearchQ(''); }} className="p-1 rounded-full"><Plus size={16}/></Button>
                            </div>
                            <div className="space-y-2 max-h-[400px] overflow-y-auto">
                                {(bar.ingredientIds || []).map(id => {
                                    const ing = ingredients.find(i => i.id === id);
                                    if(!ing) return null;
                                    return <div key={id} style={{ backgroundColor: colors.bgSecondary, borderColor: colors.border }} className="p-2 border rounded-lg flex justify-between items-center text-sm font-semibold">{ing.name} <button onClick={()=>toggleInventory('ingredients', id)} style={{ color: colors.danger }} className="hover:opacity-80 p-1 rounded"><Trash2 size={14}/></button></div>
                                })}
                            </div>
                        </div>

                        {/* Ausrüstung Panel */}
                        <div style={{ backgroundColor: colors.bgSurface, borderColor: colors.border }} className="p-4 rounded-xl border shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <h2 style={{ color: colors.accent }} className="text-lg font-bold flex items-center gap-2"><Wrench size={18}/> {t('equipment')}</h2>
                                <Button variant="ghost" onClick={() => { setInvModal({open: true, type: 'equipment'}); setSearchQ(''); }} className="p-1 rounded-full"><Plus size={16}/></Button>
                            </div>
                            <div className="space-y-2 max-h-[400px] overflow-y-auto">
                                {(bar.equipmentIds || []).map(id => {
                                    const eq = equipment.find(i => i.id === id);
                                    if(!eq) return null;
                                    return <div key={id} style={{ backgroundColor: colors.bgSecondary, borderColor: colors.border }} className="p-2 border rounded-lg flex justify-between items-center text-sm font-semibold">{eq.name} <button onClick={()=>toggleInventory('equipment', id)} style={{ color: colors.danger }} className="hover:opacity-80 p-1 rounded"><Trash2 size={14}/></button></div>
                                })}
                            </div>
                        </div>

                        {/* Gläser Panel (Added to Bar Sektion) */}
                        <div style={{ backgroundColor: colors.bgSurface, borderColor: colors.border }} className="p-4 rounded-xl border shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <h2 style={{ color: colors.accent }} className="text-lg font-bold flex items-center gap-2"><GlassWater size={18}/> {t('glasses')}</h2>
                                <Button variant="ghost" onClick={() => { setInvModal({open: true, type: 'glasses'}); setSearchQ(''); }} className="p-1 rounded-full"><Plus size={16}/></Button>
                            </div>
                            <div className="space-y-2 max-h-[400px] overflow-y-auto">
                                {(bar.glassIds || []).map(id => {
                                    const gl = glasses.find(g => g.id === id);
                                    if(!gl) return null;
                                    return <div key={id} style={{ backgroundColor: colors.bgSecondary, borderColor: colors.border }} className="p-2 border rounded-lg flex justify-between items-center text-sm font-semibold">{gl.name} <button onClick={()=>toggleInventory('glasses', id)} style={{ color: colors.danger }} className="hover:opacity-80 p-1 rounded"><Trash2 size={14}/></button></div>
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'drinks' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div>
                            <h2 className="text-xl font-bold mb-4">{t('barDrinks')}</h2>
                            {(bar.drinkIds || []).length === 0 && <p className="opacity-50 text-center py-8">{t('empty')}</p>}
                            {(bar.drinkIds || []).map(id => {
                                const d = drinks.find(dr => dr.id === id);
                                if(!d) return null;
                                const { canMake, missingIng } = checkMissing(d);
                                return (
                                    <DrinkCard
                                        key={id}
                                        drink={d}
                                        hasWarning={!canMake}
                                        warningTooltip={`${t('missingIngredients')}: ${missingIng.join(', ')}`}
                                        onEdit={null}
                                        onDelete={null}
                                        rightElement={
                                            <Button variant="ghost" onClick={() => toggleDrink(id)} icon={Trash2} className="text-red-500 p-1"></Button>
                                        }
                                    />
                                );
                            })}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold mb-4">{t('availableDrinks')}</h2>
                            <Input placeholder={t('search')} value={searchQ} onChange={setSearchQ} />
                            <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
                                {drinks.filter(d => !(bar.drinkIds || []).includes(d.id) && d.name.toLowerCase().includes(searchQ.toLowerCase())).map(d => {
                                    const { canMake, missingIng } = checkMissing(d);
                                    return (
                                        <DrinkCard
                                            key={d.id}
                                            drink={d}
                                            hasWarning={!canMake}
                                            warningTooltip={`${t('missingIngredients')}: ${missingIng.join(', ')}`}
                                            onEdit={null}
                                            onDelete={null}
                                            rightElement={
                                                <Button variant="ghost" onClick={() => toggleDrink(d.id)} icon={Plus} className="p-1"></Button>
                                            }
                                        />
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Inventory Add Modal (FILTERED: Only show items not currently in the bar) */}
            {invModal.open && (
                <Modal title={`${t('add')} - ${t(invModal.type)}`} onClose={() => setInvModal({open: false, type: 'ingredients'})}>
                    <Input placeholder={t('search')} value={searchQ} onChange={setSearchQ} />
                    <div className="max-h-[60vh] overflow-y-auto space-y-1 mt-4">
                        {(() => {
                            const listSource = invModal.type === 'ingredients' ? ingredients : invModal.type === 'equipment' ? equipment : glasses;
                            const existingIds = bar[invModal.type === 'ingredients' ? 'ingredientIds' : invModal.type === 'equipment' ? 'equipmentIds' : 'glassIds'] || [];

                            // Filtered items (showing only non-belonging items)
                            return listSource
                                .filter(item => !existingIds.includes(item.id))
                                .filter(i => i.name.toLowerCase().includes(searchQ.toLowerCase()))
                                .sort((a,b)=>a.name.localeCompare(b.name))
                                .map(item => (
                                    <div key={item.id} className="flex justify-between p-3 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg cursor-pointer transition-all border border-transparent hover:border-blue-500/10 items-center font-semibold" onClick={() => toggleInventory(invModal.type, item.id)}>
                                        <span>{item.name}</span>
                                        <Plus size={16} className="text-blue-500" />
                                    </div>
                                ));
                        })()}
                    </div>
                </Modal>
            )}

            {/* Styled print sheet injection to omit borders & title clutters */}
            <style>{`
        @media print {
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            border: 0 !important;
            background: #ffffff !important;
            color: #000000 !important;
          }
          .pdf-card {
            border: 1px solid #e5e7eb !important;
            background: #ffffff !important;
            page-break-inside: avoid;
          }
          header, nav, button, select, input, .lucide {
            display: none !important;
          }
        }
      `}</style>
        </div>
    );
};

const EXPORT_FONTS = [
    'Great Vibes',
    'Pacifico',
    'Berkshire Swash',
    'Limelight',
    'Creepster',
    'Eater',
    'Metal Mania',
    'Nosifer',
    'Segoe UI'
];

const ThreeWaySwitch = ({ value, leftValue, midValue, rightValue, leftLabel, midLabel, rightLabel, onChange, colors }) => (
    <div style={{ backgroundColor: colors.bgSecondary, borderColor: colors.border }} className="flex rounded-lg p-0.5 border">
        {[
            { val: leftValue, label: leftLabel },
            { val: midValue, label: midLabel },
            { val: rightValue, label: rightLabel }
        ].map(opt => {
            const active = value === opt.val;
            return (
                <button
                    key={opt.val}
                    type="button"
                    onClick={() => onChange(opt.val)}
                    style={{
                        backgroundColor: active ? colors.bgSurface : 'transparent',
                        color: active ? colors.accent : colors.textSecondary
                    }}
                    className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded transition-colors ${active ? 'shadow' : ''}`}
                >
                    {opt.label}
                </button>
            );
        })}
    </div>
);

const PdfExportView = ({ barId }) => {
    const { t, bars, drinks, ingredients, glasses, colors, defaultUnit } = useContext(AppContext);
    const bar = bars.find(b => b.id === barId);

    const [activeCardTab, setActiveCardTab] = useState('bar'); // 'bar' | 'prep'
    const [exporting, setExporting] = useState(false);

    // Barkarte-Optionen (von oben nach unten)
    const [barPrimaryColor, setBarPrimaryColor] = useState('#EFBF04');
    const [barSecondaryColor, setBarSecondaryColor] = useState('#a28528');
    const [barCardBgColor, setBarCardBgColor] = useState('#efc004');
    const [barFontPrimary, setBarFontPrimary] = useState('Great Vibes');
    const [barFontSecondary, setBarFontSecondary] = useState('Pacifico');
    const [barBgImage, setBarBgImage] = useState('');
    const [slot1Mode, setSlot1Mode] = useState('nonAlcoholicOnly'); // 'alcometer' | 'nonAlcoholicOnly' | 'none'
    const [slot2Mode, setSlot2Mode] = useState('ingredients'); // 'ingredients' | 'description' | 'none'
    const [slot3Mode, setSlot3Mode] = useState('none'); // 'labels' | 'glass' | 'none'
    const [barSort, setBarSort] = useState('alpha'); // 'alpha' | 'abv'
    const [barScale, setBarScale] = useState(100); // 0 - 100

    // Zubereitungskarte-Optionen (von oben nach unten)
    const [prepFontPrimary, setPrepFontPrimary] = useState('Segoe UI');
    const [prepFontSecondary, setPrepFontSecondary] = useState('Segoe UI');
    const [prepSort, setPrepSort] = useState('alpha'); // 'alpha' | 'abv'
    const [prepScale, setPrepScale] = useState(100); // 0 - 100
    const [showPrepLegend, setShowPrepLegend] = useState(true);

    const previewRef = React.useRef(null);

    if (!bar) return <p className="text-center py-8">Bar not found.</p>;

    const barDrinks = (bar.drinkIds || [])
        .map(id => drinks.find(d => d.id === id))
        .filter(Boolean);

    const sortDrinks = (list, mode) => [...list].sort((a, b) => {
        if (mode === 'abv') {
            return (parseFloat(b.calculatedAbv) || 0) - (parseFloat(a.calculatedAbv) || 0);
        }
        return a.name.localeCompare(b.name, 'de');
    });

    const sortedBarDrinks = sortDrinks(barDrinks, barSort);
    const sortedPrepDrinks = sortDrinks(barDrinks, prepSort);

    const handleLocalBgFile = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => setBarBgImage(reader.result);
        reader.readAsDataURL(file);
    };

    const buildStandaloneHtml = () => {
        const contentHtml = previewRef.current?.innerHTML || '';
        const scaleValue = (activeCardTab === 'bar' ? barScale : prepScale) / 100;
        const bgCss = activeCardTab === 'bar' && barBgImage
            ? `background-image: url("${barBgImage}"); background-size: cover; background-position: center; background-repeat: no-repeat;`
            : `background-color: ${activeCardTab === 'bar' ? '#ffffff' : '#e5e5e5'};`;

        return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8" />
<link href="https://fonts.googleapis.com/css2?family=Berkshire+Swash&family=Creepster&family=Eater&family=Great+Vibes&family=Limelight&family=Metal+Mania&family=Nosifer&family=Pacifico&display=swap" rel="stylesheet" />
<style>
  @page { size: A4 portrait; margin: 10mm; }
  html, body {
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
    ${bgCss}
  }
  .pdf-scale-root {
    transform: scale(${scaleValue});
    transform-origin: top center;
    width: ${scaleValue > 0 ? (100 / scaleValue) : 100}%;
  }
  @media print {
    html, body {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      ${bgCss}
    }
    .drink-card, .extra-card {
      break-inside: avoid;
      page-break-inside: avoid;
    }
  }
</style>
</head>
<body><div class="pdf-scale-root">${contentHtml}</div></body>
</html>`;
    };

    const renderHtmlToPdfBase64 = async (htmlContent) => {
        // Öffnet ein verstecktes/temporäres Print-Iframe mit exakt dem Template-HTML,
        // damit Schriften, Verläufe und Hintergrundbilder vor dem Druck gerendert werden.
        const iframe = document.createElement('iframe');
        iframe.style.position = 'fixed';
        iframe.style.right = '0';
        iframe.style.bottom = '0';
        iframe.style.width = '210mm';
        iframe.style.height = '297mm';
        iframe.style.opacity = '0';
        iframe.style.pointerEvents = 'none';
        document.body.appendChild(iframe);

        try {
            await new Promise((resolve) => {
                iframe.onload = () => setTimeout(resolve, 400);
                iframe.srcdoc = htmlContent;
            });

            // Falls ein nativer PDF-Generator/Renderer per invoke bereitgestellt wird, nutze ihn;
            // andernfalls System-Druckdialog ("Als PDF speichern") mit dem exakten Template auslösen.
            if (iframe.contentWindow) {
                iframe.contentWindow.focus();
                iframe.contentWindow.print();
            }
            return null;
        } finally {
            setTimeout(() => {
                if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
            }, 1500);
        }
    };

    const handleDirectSavePdf = async () => {
        setExporting(true);
        try {
            const defaultFileName = `${bar.name.replace(/\s+/g, '_')}_${activeCardTab === 'bar' ? 'Barkarte' : 'Zubereitungskarte'}.pdf`;
            const htmlContent = buildStandaloneHtml();
            const pdfBase64 = await invoke('render_html_to_pdf_base64', { htmlContent }).catch(() => null);

            if (pdfBase64) {
                await invoke('save_pdf_with_dialog', {
                    defaultFileName,
                    pdfBase64
                });
            } else {
                await renderHtmlToPdfBase64(htmlContent);
            }
        } catch (err) {
            console.error('PDF-Export fehlgeschlagen:', err);
        } finally {
            setExporting(false);
        }
    };

    const renderBarSlot1 = (drink) => {
        const abv = parseFloat(drink.calculatedAbv) || 0;
        const isAlcFree = abv === 0;
        if (slot1Mode === 'none') return null;
        if (slot1Mode === 'nonAlcoholicOnly') {
            return isAlcFree ? <span>{t('nonAlcoholic')}</span> : null;
        }
        return (
            <div className="flex items-center gap-2">
                <div
                    style={{
                        width: 110,
                        height: 10,
                        borderRadius: 999,
                        border: `1px solid ${barSecondaryColor}`,
                        overflow: 'hidden',
                        position: 'relative'
                    }}
                >
                    <div
                        style={{
                            height: '100%',
                            width: `${Math.min(100, abv * 2.5)}%`,
                            background: 'linear-gradient(to right, #2ecc71 0%, #f1c40f 30%, #e67e22 60%, #dd3d2b 100%)'
                        }}
                    />
                </div>
                <span>{isAlcFree ? t('nonAlcoholic') : `${abv}%`}</span>
            </div>
        );
    };

    const renderBarSlot2 = (drink) => {
        if (slot2Mode === 'none') return null;
        if (slot2Mode === 'description') {
            return <p style={{ color: barSecondaryColor, fontFamily: barFontSecondary, fontStyle: 'italic', margin: 0 }}>{drink.description || ''}</p>;
        }
        const liquidSorted = (drink.ingredients || [])
            .map(req => ({ req, ing: ingredients.find(i => i.id === req.ingredientId) }))
            .filter(({ ing }) => ing && ing.unitType !== 'fest')
            .sort((a, b) => (parseFloat(b.ing.abv) || 0) - (parseFloat(a.ing.abv) || 0));
        return (
            <p style={{ color: barSecondaryColor, fontFamily: barFontSecondary, margin: 0 }}>
                {liquidSorted.map(({ ing }) => ing.name).join(' - ')}
            </p>
        );
    };

    const renderBarSlot3 = (drink) => {
        if (slot3Mode === 'none') return null;
        if (slot3Mode === 'labels') {
            return <span>{(drink.labels || []).join(' · ')}</span>;
        }
        const glass = glasses.find(g => g.id === drink.glassId);
        return glass ? <span>{glass.name} ({formatCapacity(glass.capacity, defaultUnit)})</span> : null;
    };

    const STEP_ORDER = { SHAKE: 0, STIR: 1, POUR: 2, GARNISH: 3 };
    const STEP_ICON = {
        SHAKE: '🟢',
        STIR: '🔴',
        POUR: '⚫',
        GARNISH: '🧊'
    };

    const getSortedPrepSteps = (drink) => {
        const steps = [...(drink.preparationSteps || [])];
        return steps.sort((a, b) => {
            const rankA = STEP_ORDER[a.type] ?? 99;
            const rankB = STEP_ORDER[b.type] ?? 99;
            if (rankA !== rankB) return rankA - rankB;

            const ingA = ingredients.find(i => i.id === a.config?.ingredientId);
            const ingB = ingredients.find(i => i.id === b.config?.ingredientId);
            return (parseFloat(ingB?.abv) || 0) - (parseFloat(ingA?.abv) || 0);
        });
    };

    const activeScale = activeCardTab === 'bar' ? barScale : prepScale;

    return (
        <div className="max-w-7xl mx-auto space-y-6 pb-16">
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/css2?family=Berkshire+Swash&family=Creepster&family=Eater&family=Great+Vibes&family=Limelight&family=Metal+Mania&family=Nosifer&family=Pacifico&display=swap"
            />

            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-extrabold tracking-tight">{bar.name} – {t('export')}</h1>
                <Button onClick={handleDirectSavePdf} disabled={exporting} icon={Download}>
                    {t('exportBtn')}
                </Button>
            </div>

            {/* Tabs: Barkarte / Zubereitungskarte */}
            <div style={{ backgroundColor: colors.bgSecondary, borderColor: colors.border }} className="flex rounded-lg p-1 border max-w-md mx-auto">
                <button
                    type="button"
                    onClick={() => setActiveCardTab('bar')}
                    style={{
                        backgroundColor: activeCardTab === 'bar' ? colors.bgSurface : 'transparent',
                        color: activeCardTab === 'bar' ? colors.accent : colors.textSecondary
                    }}
                    className={`flex-1 py-2 text-sm font-bold rounded ${activeCardTab === 'bar' ? 'shadow' : ''}`}
                >
                    {t('barCardTab')}
                </button>
                <button
                    type="button"
                    onClick={() => setActiveCardTab('prep')}
                    style={{
                        backgroundColor: activeCardTab === 'prep' ? colors.bgSurface : 'transparent',
                        color: activeCardTab === 'prep' ? colors.accent : colors.textSecondary
                    }}
                    className={`flex-1 py-2 text-sm font-bold rounded ${activeCardTab === 'prep' ? 'shadow' : ''}`}
                >
                    {t('prepCardTab')}
                </button>
            </div>

            {/* Optionen-Panel */}
            <div style={{ backgroundColor: colors.bgSurface, borderColor: colors.border }} className="p-6 rounded-2xl border space-y-4">
                {activeCardTab === 'bar' ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <label className="flex flex-col gap-1 text-xs font-bold">
                                <span style={{ color: colors.textSecondary }}>{t('primaryColor')}</span>
                                <input type="color" value={barPrimaryColor} onChange={e => setBarPrimaryColor(e.target.value)} className="h-10 w-full rounded cursor-pointer" />
                            </label>
                            <label className="flex flex-col gap-1 text-xs font-bold">
                                <span style={{ color: colors.textSecondary }}>{t('secondaryColor')}</span>
                                <input type="color" value={barSecondaryColor} onChange={e => setBarSecondaryColor(e.target.value)} className="h-10 w-full rounded cursor-pointer" />
                            </label>
                            <label className="flex flex-col gap-1 text-xs font-bold">
                                <span style={{ color: colors.textSecondary }}>{t('cardBgColor')}</span>
                                <input type="color" value={barCardBgColor} onChange={e => setBarCardBgColor(e.target.value)} className="h-10 w-full rounded cursor-pointer" />
                            </label>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-xs font-bold mb-1">{t('fontPrimary')}</label>
                                <select value={barFontPrimary} onChange={e => setBarFontPrimary(e.target.value)} className="w-full p-2 rounded border">
                                    {EXPORT_FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-xs font-bold mb-1">{t('fontSecondary')}</label>
                                <select value={barFontSecondary} onChange={e => setBarFontSecondary(e.target.value)} className="w-full p-2 rounded border">
                                    {EXPORT_FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label style={{ color: colors.textSecondary }} className="block text-xs font-bold mb-1">{t('backgroundImage')}</label>
                            <div className="flex gap-2 items-center">
                                <input
                                    type="text"
                                    value={barBgImage.startsWith('data:') ? 'Lokale Datei geladen' : barBgImage}
                                    onChange={e => setBarBgImage(e.target.value)}
                                    placeholder="https://... oder .png/.jpg/.svg"
                                    style={{ backgroundColor: colors.bgSecondary, borderColor: colors.border, color: colors.textPrimary }}
                                    className="flex-1 p-2 rounded border text-sm"
                                />
                                <label style={{ backgroundColor: colors.bgHover, borderColor: colors.border }} className="cursor-pointer px-3 py-2 rounded border text-xs font-bold shrink-0">
                                    {t('imageUpload')}
                                    <input type="file" accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml" onChange={handleLocalBgFile} className="hidden" />
                                </label>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-xs font-bold mb-1">{t('slotTopRight')}</label>
                                <ThreeWaySwitch
                                    value={slot1Mode}
                                    leftValue="alcometer"
                                    midValue="nonAlcoholicOnly"
                                    rightValue="none"
                                    leftLabel={t('alcometer')}
                                    midLabel={t('nonAlcoholicOnly')}
                                    rightLabel="-"
                                    onChange={setSlot1Mode}
                                    colors={colors}
                                />
                            </div>
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-xs font-bold mb-1">{t('slotBottomLeft')}</label>
                                <ThreeWaySwitch
                                    value={slot2Mode}
                                    leftValue="ingredients"
                                    midValue="description"
                                    rightValue="none"
                                    leftLabel={t('ingredientsNoQty')}
                                    midLabel={t('description')}
                                    rightLabel="-"
                                    onChange={setSlot2Mode}
                                    colors={colors}
                                />
                            </div>
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-xs font-bold mb-1">{t('slotBottomRight')}</label>
                                <ThreeWaySwitch
                                    value={slot3Mode}
                                    leftValue="labels"
                                    midValue="none"
                                    rightValue="glass"
                                    leftLabel={t('labels')}
                                    midLabel="-"
                                    rightLabel={t('glassSize')}
                                    onChange={setSlot3Mode}
                                    colors={colors}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-xs font-bold mb-1">{t('sortOrder')}</label>
                                <select value={barSort} onChange={e => setBarSort(e.target.value)} className="w-full p-2 rounded border">
                                    <option value="alpha">{t('sortAlphabetical')}</option>
                                    <option value="abv">{t('sortAbv')}</option>
                                </select>
                            </div>
                            <div className="flex items-center gap-4 pb-1">
                                <span style={{ color: colors.textSecondary }} className="text-xs font-bold shrink-0">{t('scale')}</span>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    step="1"
                                    value={barScale}
                                    onChange={e => setBarScale(Number(e.target.value))}
                                    style={{ accentColor: colors.accent }}
                                    className="flex-1 cursor-pointer"
                                />
                                <span style={{ color: colors.accent }} className="w-14 text-right text-sm font-bold shrink-0">{barScale}%</span>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-xs font-bold mb-1">{t('fontPrimary')}</label>
                                <select value={prepFontPrimary} onChange={e => setPrepFontPrimary(e.target.value)} className="w-full p-2 rounded border">
                                    {EXPORT_FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-xs font-bold mb-1">{t('fontSecondary')}</label>
                                <select value={prepFontSecondary} onChange={e => setPrepFontSecondary(e.target.value)} className="w-full p-2 rounded border">
                                    {EXPORT_FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                            <div>
                                <label style={{ color: colors.textSecondary }} className="block text-xs font-bold mb-1">{t('sortOrder')}</label>
                                <select value={prepSort} onChange={e => setPrepSort(e.target.value)} className="w-full p-2 rounded border">
                                    <option value="alpha">{t('sortAlphabetical')}</option>
                                    <option value="abv">{t('sortAbv')}</option>
                                </select>
                            </div>
                            <div className="flex items-center gap-4 pb-1">
                                <span style={{ color: colors.textSecondary }} className="text-xs font-bold shrink-0">{t('scale')}</span>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    step="1"
                                    value={prepScale}
                                    onChange={e => setPrepScale(Number(e.target.value))}
                                    style={{ accentColor: colors.accent }}
                                    className="flex-1 cursor-pointer"
                                />
                                <span style={{ color: colors.accent }} className="w-14 text-right text-sm font-bold shrink-0">{prepScale}%</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 pt-1">
                            <span style={{ color: showPrepLegend ? colors.accent : colors.textSecondary }} className="text-xs font-bold select-none">
                                {t('showLegend')}
                            </span>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={showPrepLegend}
                                onClick={() => setShowPrepLegend(prev => !prev)}
                                style={{ backgroundColor: showPrepLegend ? colors.accent : colors.bgHover }}
                                className="relative shrink-0 h-6 w-11 p-0 rounded-full transition-colors focus:outline-none"
                            >
                                <span
                                    className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                                        showPrepLegend ? 'translate-x-5' : 'translate-x-0'
                                    }`}
                                />
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* Live-Preview */}
            <div style={{ borderColor: colors.border }} className="rounded-2xl border overflow-hidden">
                <div style={{ backgroundColor: colors.bgSecondary, color: colors.textSecondary }} className="px-4 py-2 text-xs font-bold uppercase tracking-wider">
                    {t('livePreview')}
                </div>
                <div className="p-6 overflow-x-auto bg-white">
                    <div
                        ref={previewRef}
                        style={{
                            transform: `scale(${activeScale / 100})`,
                            transformOrigin: 'top center',
                            width: activeScale > 0 ? `${10000 / activeScale}%` : '100%',
                            backgroundImage: activeCardTab === 'bar' && barBgImage ? `url("${barBgImage}")` : 'none',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                            WebkitPrintColorAdjust: 'exact',
                            printColorAdjust: 'exact',
                            padding: 32,
                            borderRadius: 12
                        }}
                    >
                        {activeCardTab === 'bar' ? (
                            <div>
                                <h2 style={{ fontFamily: barFontPrimary, color: barPrimaryColor, textAlign: 'center', fontSize: '3.75rem', marginBottom: 32 }}>
                                    {bar.name}
                                </h2>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 18 }}>
                                    {sortedBarDrinks.map(drink => {
                                        const isBottomEmpty = slot2Mode === 'none' && slot3Mode === 'none';
                                        return (
                                            <div
                                                key={drink.id}
                                                style={{
                                                    background: `radial-gradient(circle, ${barCardBgColor}44 0%, ${barCardBgColor}22 85%)`,
                                                    border: `1px solid ${barSecondaryColor}`,
                                                    borderRadius: 10,
                                                    padding: 18,
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    justifyContent: isBottomEmpty ? 'center' : 'space-between',
                                                    minHeight: isBottomEmpty ? 96 : undefined
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center',
                                                        borderBottom: isBottomEmpty ? 'none' : `1px solid ${barSecondaryColor}`,
                                                        paddingBottom: isBottomEmpty ? 0 : 8,
                                                        marginBottom: isBottomEmpty ? 0 : 10,
                                                        gap: 12
                                                    }}
                                                >
                                                    <h3 style={{ fontFamily: barFontPrimary, color: barPrimaryColor, margin: 0, fontSize: '1.65rem' }}>{drink.name}</h3>
                                                    <div style={{ fontFamily: barFontSecondary, color: barSecondaryColor, fontSize: '0.9rem', fontWeight: 'bold' }}>
                                                        {renderBarSlot1(drink)}
                                                    </div>
                                                </div>
                                                {!isBottomEmpty && (
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, fontSize: '0.95rem' }}>
                                                        <div style={{ flex: 1 }}>{renderBarSlot2(drink)}</div>
                                                        <div style={{ fontFamily: barFontSecondary, color: barSecondaryColor, fontSize: '0.85rem', textAlign: 'right' }}>
                                                            {renderBarSlot3(drink)}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ) : (
                            <div>
                                <h2 style={{ fontFamily: prepFontPrimary, textAlign: 'center', fontSize: '3.25rem', marginBottom: 20, color: '#1e1e1e' }}>
                                    {bar.name} – {t('prepCardTab')}
                                </h2>
                                {showPrepLegend && (
                                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 18, padding: '10px 16px', marginBottom: 24, border: '1px solid #664d00', borderRadius: 8, backgroundColor: '#f5f5f5', color: '#1e1e1e', fontFamily: prepFontSecondary, fontSize: '0.95rem' }}>
                                        <span>🟢 = {t('legendShake')}</span>
                                        <span>🔴 = {t('legendStir')}</span>
                                        <span>⚫ = {t('legendPour')}</span>
                                        <span>🧊 = {t('legendGarnish')}</span>
                                    </div>
                                )}
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 18 }}>
                                    {sortedPrepDrinks.map(drink => (
                                        <div key={drink.id} style={{ border: '1px solid #333333', borderRadius: 10, padding: 18, backgroundColor: '#f5f5f5' }}>
                                            <h3 style={{ fontFamily: prepFontPrimary, margin: '0 0 12px 0', borderBottom: '1px solid #333333', paddingBottom: 8, color: '#1e1e1e', fontSize: '1.5rem' }}>
                                                {drink.name}
                                            </h3>
                                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontFamily: prepFontSecondary, color: '#1e1e1e', fontSize: '0.95rem' }}>
                                                {getSortedPrepSteps(drink).map((step, i) => {
                                                    const ingReq = (drink.ingredients || []).find(r => r.ingredientId === step.config?.ingredientId);
                                                    const ing = ingredients.find(item => item.id === step.config?.ingredientId);
                                                    const unit = ing?.unitType === 'fest' ? 'Stück' : (ingReq?.unit || defaultUnit);
                                                    const icon = STEP_ICON[step.type] || '•';
                                                    return (
                                                        <li key={step.id || i} style={{ marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
                                                            <span>{icon}</span>
                                                            {ingReq && <span style={{ fontWeight: 600 }}>{ingReq.amount} {unit}</span>}
                                                            <span>{ing ? ing.name : ''}</span>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const DEFAULT_CALCULATOR_PARAMS = {
    total_visitors: 50,
    non_alcoholic_visitors: 10,
    duration_hours: 4,
    drinks_per_person_hour: 1.5,
    buffer_pct: 10,
    peak_amplitude_pct: 50,
    peak_width_pct: 22,
    peak_position_pct: 55
};

const EventCalculatorView = ({ initialBarId }) => {
    const { t, bars, drinks, ingredients, colors, defaultUnit, calculatorState, setCalculatorState } = useContext(AppContext);

    const [selectedBarId, setSelectedBarId] = useState(
        initialBarId || calculatorState?.selectedBarId || bars[0]?.id || ''
    );
    const [advancedMode, setAdvancedMode] = useState(Boolean(calculatorState?.advancedMode));
    const [params, setParams] = useState(() => ({
        ...DEFAULT_CALCULATOR_PARAMS,
        ...(calculatorState?.params || {})
    }));
    const [popularityByDrinkId, setPopularityByDrinkId] = useState(
        () => calculatorState?.popularityByDrinkId || {}
    );
    const [results, setResults] = useState(() => calculatorState?.results || null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (initialBarId) {
            setSelectedBarId(initialBarId);
        } else if (!selectedBarId && calculatorState?.selectedBarId) {
            setSelectedBarId(calculatorState.selectedBarId);
        } else if (!selectedBarId && bars.length > 0) {
            setSelectedBarId(bars[0].id);
        }
    }, [initialBarId, bars, selectedBarId, calculatorState?.selectedBarId]);

    const selectedBar = bars.find(b => b.id === selectedBarId);
    const barDrinks = selectedBar
        ? (selectedBar.drinkIds || []).map(id => drinks.find(d => d.id === id)).filter(Boolean)
        : [];

    useEffect(() => {
        setPopularityByDrinkId(prev => {
            const next = {};
            barDrinks.forEach(drink => {
                next[drink.id] = prev[drink.id] !== undefined ? prev[drink.id] : 50;
            });
            return next;
        });
    }, [selectedBarId, barDrinks.length]);

    useEffect(() => {
        setCalculatorState({
            selectedBarId,
            advancedMode,
            params,
            popularityByDrinkId,
            results
        });
    }, [selectedBarId, advancedMode, params, popularityByDrinkId, results, setCalculatorState]);

    const parseIntPct = (raw, min = 0, max = null) => {
        const cleaned = String(raw ?? '').replace(/[^\d]/g, '');
        const num = cleaned === '' ? 0 : parseInt(cleaned, 10);
        const clampedMin = Math.max(min, num);
        return max !== null ? Math.min(max, clampedMin) : clampedMin;
    };

    const buildCalculatorDrinks = () =>
        barDrinks.map(drink => {
            const ingredientMap = {};
            (drink.ingredients || []).forEach(ingReq => {
                const ing = ingredients.find(i => i.id === ingReq.ingredientId);
                if (!ing || ing.unitType === 'fest') return;
                const ml = calculateAmountInMl(ingReq.amount, ingReq.unit || defaultUnit);
                const liters = ml / 1000;
                if (liters > 0) {
                    ingredientMap[ing.name] = (ingredientMap[ing.name] || 0) + liters;
                }
            });

            const abvPercent = parseFloat(drink.calculatedAbv) || 0;
            const popPct = advancedMode
                ? Math.min(100, Math.max(0, parseInt(popularityByDrinkId[drink.id] ?? 50, 10) || 0))
                : 50;
            return {
                name: drink.name,
                popularity_score: popPct / 100,
                abv: Math.min(1, Math.max(0, abvPercent / 100)),
                ingredients: ingredientMap
            };
        });

    const handleRun = async () => {
        setError('');
        setLoading(true);
        try {
            const bufferDecimal = parseIntPct(params.buffer_pct, 0) / 100;
            const peakAmplitudeDecimal = advancedMode
                ? parseIntPct(params.peak_amplitude_pct, 0) / 100
                : 0.5;
            const peakWidthPct = advancedMode
                ? parseIntPct(params.peak_width_pct, 0, 100)
                : 22;
            const peakPositionPct = advancedMode
                ? parseIntPct(params.peak_position_pct, 0, 100)
                : 55;
            const drinksPerPersonHour = advancedMode
                ? (parseFloat(params.drinks_per_person_hour) || 0)
                : 1.5;

            const payload = {
                totalVisitors: Math.max(0, parseInt(params.total_visitors, 10) || 0),
                nonAlcoholicVisitors: Math.max(0, parseInt(params.non_alcoholic_visitors, 10) || 0),
                durationHours: parseFloat(params.duration_hours) || 0,
                drinksPerPersonHour,
                buffer: bufferDecimal,
                peakAmplitude: peakAmplitudeDecimal,
                peakWidthPct,
                peakPositionPct,
                drinks: buildCalculatorDrinks()
            };
            const output = await invoke('run_calculator', payload);
            setResults(output);
        } catch (err) {
            setError(typeof err === 'string' ? err : err?.message || String(err));
            setResults(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-3xl font-extrabold tracking-tight">{t('eventCalculator')}</h1>

            <div style={{ backgroundColor: colors.bgSurface, borderColor: colors.border }} className="p-6 rounded-2xl border shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="flex-1">
                        <label style={{ color: colors.textSecondary }} className="block text-sm mb-1 font-bold">{t('selectBar')}</label>
                        <select
                            value={selectedBarId}
                            onChange={e => setSelectedBarId(e.target.value)}
                            style={{ borderColor: colors.border }}
                            className="w-full p-2 rounded border"
                        >
                            <option value="">-- {t('selectBar')} --</option>
                            {bars.map(b => (
                                <option key={b.id} value={b.id}>{b.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center gap-3 pb-1">
                        <span style={{ color: advancedMode ? colors.accent : colors.textSecondary }} className="text-sm font-bold select-none">
                            {t('advancedSettings')}
                        </span>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={advancedMode}
                            onClick={() => setAdvancedMode(prev => !prev)}
                            style={{ backgroundColor: advancedMode ? colors.accent : colors.bgHover }}
                            className="relative shrink-0 h-6 w-11 p-0 rounded-full transition-colors focus:outline-none"
                        >
                            <span
                                className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                                    advancedMode ? 'translate-x-5' : 'translate-x-0'
                                }`}
                            />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        type="number"
                        min="0"
                        step="1"
                        label={t('totalVisitors')}
                        value={params.total_visitors}
                        onChange={v => setParams({ ...params, total_visitors: v })}
                    />
                    <Input
                        type="number"
                        min="0"
                        step="1"
                        label={t('nonAlcoholicVisitors')}
                        value={params.non_alcoholic_visitors}
                        onChange={v => setParams({ ...params, non_alcoholic_visitors: v })}
                    />
                    <Input
                        type="number"
                        min="0.1"
                        step="0.5"
                        label={t('durationHours')}
                        value={params.duration_hours}
                        onChange={v => setParams({ ...params, duration_hours: v })}
                    />
                    <Input
                        type="number"
                        min="0"
                        step="1"
                        label={t('bufferLabel')}
                        value={params.buffer_pct}
                        onChange={v => setParams({ ...params, buffer_pct: parseIntPct(v, 0) })}
                    />

                    {advancedMode && (
                        <>
                            <Input
                                type="number"
                                min="0"
                                step="0.1"
                                label={t('drinksPerPersonHour')}
                                value={params.drinks_per_person_hour}
                                onChange={v => setParams({ ...params, drinks_per_person_hour: v })}
                            />
                            <Input
                                type="number"
                                min="0"
                                step="1"
                                label={t('peakAmplitudeLabel')}
                                value={params.peak_amplitude_pct}
                                onChange={v => setParams({ ...params, peak_amplitude_pct: parseIntPct(v, 0) })}
                            />
                            <Input
                                type="number"
                                min="0"
                                max="100"
                                step="1"
                                label={t('peakWidthLabel')}
                                value={params.peak_width_pct}
                                onChange={v => setParams({ ...params, peak_width_pct: parseIntPct(v, 0, 100) })}
                            />
                            <Input
                                type="number"
                                min="0"
                                max="100"
                                step="1"
                                label={t('peakPositionLabel')}
                                value={params.peak_position_pct}
                                onChange={v => setParams({ ...params, peak_position_pct: parseIntPct(v, 0, 100) })}
                            />
                        </>
                    )}
                </div>

                {advancedMode && (
                    <div className="w-full">
                        <label style={{ color: colors.textSecondary }} className="block text-sm mb-2 font-bold">
                            {t('drinkPopularity')}
                        </label>
                        <div
                            style={{ backgroundColor: colors.bgPrimary, borderColor: colors.border }}
                            className="w-full max-h-60 overflow-y-auto rounded-xl border divide-y"
                        >
                            {barDrinks.length === 0 ? (
                                <p className="p-4 text-sm opacity-60">{t('empty')}</p>
                            ) : (
                                barDrinks.map(drink => {
                                    const val = popularityByDrinkId[drink.id] ?? 50;
                                    return (
                                        <div key={drink.id} className="p-3 flex items-center gap-4">
                                            <span className="w-40 shrink-0 text-sm font-semibold truncate" title={drink.name}>
                                                {drink.name}
                                            </span>
                                            <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                step="1"
                                                value={val}
                                                onChange={e =>
                                                    setPopularityByDrinkId(prev => ({
                                                        ...prev,
                                                        [drink.id]: Number(e.target.value)
                                                    }))
                                                }
                                                style={{ accentColor: colors.accent }}
                                                className="flex-1 cursor-pointer"
                                            />
                                            <span style={{ color: colors.accent }} className="w-14 text-right text-sm font-bold shrink-0">
                                                {val}%
                                            </span>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                )}

                <div className="flex justify-end">
                    <Button onClick={handleRun} disabled={loading || !selectedBarId} icon={Calculator}>
                        {t('calculate')}
                    </Button>
                </div>
            </div>

            {error && (
                <div style={{ borderColor: colors.danger, color: colors.danger }} className="p-4 rounded-xl border bg-red-500/10 text-sm font-semibold">
                    {error}
                </div>
            )}

            {results && (
                <div style={{ backgroundColor: colors.bgSurface, borderColor: colors.border }} className="p-6 rounded-2xl border shadow-sm">
                    <h2 className="text-xl font-bold mb-4">{t('results')}</h2>
                    {Object.keys(results).length === 0 ? (
                        <p className="opacity-60 text-sm">{t('empty')}</p>
                    ) : (
                        <div className="divide-y" style={{ borderColor: colors.border }}>
                            {Object.entries(results)
                                .sort(([a], [b]) => a.localeCompare(b))
                                .map(([ingredient, liters]) => (
                                    <div key={ingredient} className="py-2.5 flex justify-between items-center text-sm">
                                        <span className="font-semibold">{ingredient}</span>
                                        <span style={{ color: colors.accent }} className="font-bold">
                                            {Number(liters).toFixed(3)} L
                                        </span>
                                    </div>
                                ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};