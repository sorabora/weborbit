const menuStyle = { baseColor: "#242a31", borderColor: "#5aa9ff" };
const dangerStyle = { baseColor: "#733", borderColor: "#ff5a5a" };
const menuStyleDisabled = { baseColor: "#525e6d", borderColor: "#83a0c0" };

function drawMainMenu() {
  textSize(30);
  background("#05070a");
  const geom = introEarth || menuEarthGeom();
  drawIntroEarth({
    x: geom.x + mouseX / 64,
    y: geom.y + mouseY / 64,
    r: geom.r,
  });

  const buttons = runFilter(
    "menu:buttons",
    [
      { id: "menu-world", label: "New World", style: menuStyle },
      { id: "menu-career", label: "Play Existing World", style: menuStyle },
      { id: "menu-credits", label: "Credits", style: menuStyle },
      { id: "menu-modloader", label: "Modloader", style: menuStyle },
      {
        id: "menu-featured-mods",
        label: featuredMods
          ? `Featured Mods (${featuredMods.length})`
          : "Featured Mods",
        style: menuStyle,
      },
      { id: "menu-keybinds", label: "Keybinds", style: menuStyle },
    ],
    {},
  );

  // one column, stacked, over on the earth-free side of the screen
  const btnW = Math.min(320, width * 0.32);
  const btnH = 62;
  const gap = 14;
  const stackH = buttons.length * btnH + (buttons.length - 1) * gap;
  const bx = width * 0.72 - btnW / 2;
  const startY = height / 2 - stackH / 2;
  buttons.forEach((b, i) => {
    GUIAPI.button(
      bx,
      startY + i * (btnH + gap),
      btnW,
      btnH,
      { id: b.id, ...b.style },
      b.label,
    );
  });
}

function drawKeyBindsMenu() {
  GUIAPI.panel(
    width / 1.5,
    height / 1.5,
    { dim: true, borderColor: "#555", id: "keybinds" },
    undefined,
    (ui) => {
      ui.label("Keybinds", { size: 28, align: CENTER, height: 40 });

      ui.button(
        0,
        0,
        350,
        85,
        {
          id: "keybind-invert-vab-zoom",
          ...menuStyle,
        },
        `Invert VAB Zoom: ${controls.invertVabZoom ? "On" : "Off"}`,
      );

      ui.button(
        0,
        0,
        350,
        85,
        {
          id: "keybind-invert-flight-zoom",
          ...menuStyle,
        },
        `Invert Flight Zoom: ${controls.invertFlightZoom ? "On" : "Off"}`,
      );

      ui.button(
        0,
        0,
        350,
        85,
        {
          id: "keybinds-close",
          ...menuStyle,
        },
        "Close",
      );
    },
  );
}

// panel labels don't wrap, so keep each line short
const creditSections = [
  [
    "Textures",
    [
      "Planet textures are modified versions of graphics by",
      "Solar System Scope (solarsystemscope.com), CC BY 4.0",
      "VAB, launchtower and launchpad textures by @crowm on SFS forums",
      "Decoupler and capsule texture by @ilikespace on SFS forums",
    ],
  ],
  [
    "Moon and dwarf planet images", // dwarf planet because pluto isn't a planet
    [
      "Via Wikimedia Commons; cropped, resized and converted to AVIF",
      "Europa, Ganymede: NASA/JPL-Caltech/SwRI/MSSS/Kevin M. Gill (CC BY 2.0)",
      "Titan: NASA/JPL-Caltech/SSI/Kevin M. Gill (CC BY 2.0)",
      "Ariel, Oberon: Kevin M. Gill (CC BY 2.0)",
      "Callisto, Miranda: zelario12 (CC BY-SA 2.0)",
      "(edited Callisto and Miranda images shared under CC BY-SA 2.0)",
      "Io, Dione: NASA (public domain)",
      "Mimas, Rhea: NASA/JPL/Space Science Institute (public domain)",
      "Enceladus, Umbriel, Titania: NASA/JPL (public domain)",
      "Tethys: NASA/JPL-Caltech/SSI/Gordan Ugarkovic (public domain)",
      "Iapetus: Anonymsiy (public domain)",
      "Triton: NASA/JPL/USGS (public domain)",
    ],
  ],
  [
    "Moon image and dwarf planet sources (commons.wikimedia.org/wiki/)", //  // dwarf planet because pluto's bitchass isn't a planet
    [
      "File:Europa_-_Perijove_45_(cropped).png",
      "File:Ganymede_-_Perijove_34_Composite.png",
      "File:Titan_in_true_color_by_Kevin_M._Gill.jpg",
      "File:Ariel_in_monochrome.jpg",
      "File:Oberon_in_true_color_by_Kevin_M._Gill.jpg",
      "File:Callisto_VGR2_C2060635_OGB.png",
      "File:Miranda_mosaic_in_color_-_Voyager_2.png",
    ],
  ],
  [
    "Fonts",
    [
      "DM Mono by Colophon Foundry, SIL Open Font License 1.1",
      "Px437 IBM VGA 8x16 by VileR (int10h.org), CC BY-SA 4.0",
    ],
  ],
  [
    "Libraries",
    [
      "p5.js by the Processing Foundation and contributors, LGPL 2.1",
      "p5.sound.js by the Processing Foundation and contributors, LGPL 2.1",
      "Tone.js by Yotam Mann, MIT",
      "supabase-js by Supabase, MIT",
      "flag-icons by Panayiotis Lipiridis, MIT",
    ],
  ],
  [
    "Licenses",
    [
      "creativecommons.org/licenses/by/2.0/",
      "creativecommons.org/licenses/by/4.0/",
      "creativecommons.org/licenses/by-sa/2.0/",
      "creativecommons.org/licenses/by-sa/4.0/",
      "openfontlicense.org",
      "gnu.org/licenses/old-licenses/lgpl-2.1.html",
      "opensource.org/license/mit",
    ],
  ],
];

function drawCreditsMenu() {
  const closeHeight = 50;
  const { footer } = GUIAPI.panel(
    width / 1.5,
    height / 1.5,
    {
      dim: true,
      borderColor: "#555",
      id: "credits",
      footer: closeHeight + 8,
    },
    undefined,
    (ui) => {
      ui.label("Credits", { size: 28, align: CENTER, height: 40 });
      ui.label("@sorabora - Developer", {
        size: 20,
        align: CENTER,
        height: 50,
      });

      ui.label("@Crowm - Artist", {
        size: 20,
        align: CENTER,
        height: 50,
      });

      ui.label("@ilikespace - Artist", {
        size: 20,
        align: CENTER,
        height: 50,
      });

      for (const [heading, lines] of creditSections) {
        ui.label(heading, {
          size: 18,
          align: CENTER,
          height: 34,
          color: "#5aa9ff",
        });
        for (const line of lines) {
          ui.label(line, { size: 13, align: CENTER, height: 16 });
        }
      }
    },
  );

  // outside the scrolling area so it is always reachable
  GUIAPI.button(
    footer.x + (footer.sx - 350) / 2,
    footer.y + 8,
    350,
    closeHeight,
    {
      id: "credits-close",
      baseColor: "#1f398f",
      hoverColor: "#2a32c0",
      activeColor: "#1a1770",
    },
    "Close",
  );
}

function drawModLoaderMenu() {
  GUIAPI.panel(
    width / 1.5,
    height / 1.5,
    { dim: true, borderColor: "#555", id: "modloader" },
    undefined,
    (ui) => {
      ui.label("Modloader", { size: 28, align: CENTER, height: 40 });

      for (let i = 0; i < loaded.length; i++) {
        const pack = loaded[i];
        ui.label(i === 0 ? "Base Game" : (pack.name ?? "Unnamed Mod"), {
          size: 20,
          height: 26,
        });
        ui.label(
          `v${pack.modVersion ?? pack.version}   ${pack.parts.length} parts`,
          { size: 14, color: "#aaa", height: 18 },
        );
        if (i === 0) {
          continue;
        }
        ui.button(
          0,
          4,
          undefined,
          30,
          {
            id: "mod-delete-" + i,
            baseColor: "#7a2a2a",
            hoverColor: "#a03c3c",
            activeColor: "#5e1f1f",
          },
          "Delete",
        );
      }

      for (let i = 0; i < jsMods.length; i++) {
        ui.label(jsMods[i].name, { size: 20, height: 26 });
        ui.label("JS mod (removal takes effect after reload)", {
          size: 14,
          color: "#aaa",
          height: 18,
        });
        ui.button(
          0,
          4,
          undefined,
          30,
          {
            id: "jsmod-delete-" + i,
            baseColor: "#7a2a2a",
            hoverColor: "#a03c3c",
            activeColor: "#5e1f1f",
          },
          "Delete",
        );
      }

      ui.button(
        0,
        0,
        undefined,
        60,
        {
          id: "modloader-new",
          baseColor: "#1f8f1f",
          hoverColor: "#2ac050",
          activeColor: "#177023",
        },
        "Load New",
      );

      ui.button(
        0,
        0,
        undefined,
        60,
        {
          id: "modloader-close",
          baseColor: "#1f398f",
          hoverColor: "#2a32c0",
          activeColor: "#1a1770",
        },
        "Close",
      );

      const red = {
        baseColor: "#8f1f1f",
        hoverColor: "#c02a2a",
        activeColor: "#701717",
      };
      if (!jsModPickerOpen) {
        ui.button(0, 0, undefined, 60, { id: "modloader-js", ...red }, "Load JS Mod");
      } else {
        // the red button splits into three columns
        const row = ui.row(60);
        const colGap = 6;
        const colW = (row.sx - colGap * 2) / 3;
        [
          ["modloader-js-server", "From Server"],
          ["modloader-js-file", "From File"],
          ["modloader-js-paste", "Paste"],
        ].forEach(([id, label], i) => {
          GUIAPI.button(
            row.x + i * (colW + colGap),
            row.y,
            colW,
            row.sy,
            { id, ...red },
            label,
          );
        });
      }
    },
  );
}

async function getData() {
  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/sorabora/Centralorbit/main/FEATURED_MODS.json",
    );

    if (!response.ok) {
      console.warn(`featured mods: HTTP ${response.status}`);
      return null;
    }

    const res = await response.json();
    return res;
  } catch (e) {
    console.warn("featured mods won't load:", e);
    return null;
  }
}

const featuredTierLabels = {
  1: "★☆☆ Featured",
  2: "★★☆ Exceptional",
  3: "★★★ Flagship",
};

function drawFeaturedModsMenu() {
  GUIAPI.panel(
    width / 1.5,
    height / 1.5,
    { dim: true, borderColor: "#555", id: "featured-mods" },
    undefined,
    (ui) => {
      ui.label("Featured Mods", { size: 28, align: CENTER, height: 40 });

      for (let i = 0; i < (featuredMods ?? []).length; i++) {
        const mod = featuredMods[i];
        ui.button(
          0,
          0,
          550,
          80,
          {
            id: "featured-mod-" + i,
            data: {
              threadUrl: mod.threadUrl,
              title: mod.title,
              type: "featured-mod",
            },
            baseColor: "#1f4f8f",
            hoverColor: "#2a6ac0",
            activeColor: "#173d70",
          },
          `${mod.title}  ${featuredTierLabels[mod.tier] ?? ""}`,
        );
      }

      ui.button(
        0,
        0,
        550,
        80,
        {
          id: "featured-mods-close",
          baseColor: "#1f398f",
          hoverColor: "#2a32c0",
          activeColor: "#1a1770",
        },
        "Close",
      );
    },
  );
}
