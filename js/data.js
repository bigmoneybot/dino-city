/* Residents of Dino City. Every fact below was checked against the sources listed with it. */
window.DINOS = [
  {
    id: 'tri', art: 'tri', x: 640, w: 400, name: 'Triceratops', say: 'try-SAIR-uh-tops',
    nick: 'Tris', job: 'Bus commuter', voice: { type: 'triangle', f0: 190, f1: 120, dur: .5 },
    intro: "Bus 66 is late again. At least my frill is a decent umbrella.",
    meta: [['Lived', '68 to 66 million years ago'], ['Length', 'about 9 m (30 ft)'], ['Diet', 'Plants']],
    facts: [
      "My skull could be up to about 2.5 metres long, one of the biggest skulls of any land animal ever.",
      "I had batteries of teeth: 36 to 40 tooth columns on each side of each jaw, with spares stacked underneath, and worn teeth were replaced all my life.",
      "Fossils show injuries from horn fights between Triceratops. Scientists think my frill and horns were also for showing off to rivals and mates."
    ],
    sources: [['Natural History Museum', 'https://www.nhm.ac.uk/discover/dino-directory/triceratops.html'], ['Britannica', 'https://www.britannica.com/animal/Triceratops'], ['Farke et al., PLOS ONE (via NIH)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2617760/']]
  },
  {
    id: 'trex', art: 'trex', x: 1230, w: 400, name: 'Tyrannosaurus rex', say: 'tie-RAN-oh-SAWR-us rex',
    nick: 'Rex', job: 'Barista at Rex Espresso', voice: { type: 'sawtooth', f0: 110, f1: 70, dur: .55 },
    intro: "One oat latte coming up! Yes, I can reach the cups. Mostly.",
    meta: [['Lived', '68 to 66 million years ago'], ['Length', 'up to about 12 m (40 ft)'], ['Diet', 'Meat']],
    facts: [
      "My arms were tiny, shorter than my shoulder blade, but the muscles could have lifted roughly 180 kg (400 lb).",
      "My bite was among the strongest of any land animal: studies estimate nearly 8,000 pounds of force, about the weight of three small cars.",
      "My teeth were serrated like steak knives and up to 30 cm long, counting the root."
    ],
    sources: [['Britannica (arm strength)', 'https://www.britannica.com/animal/How-much-weight-might-Tyrannosaurus-rex-arms-have-been-able-to-lift'], ['Gignac and Erickson, Scientific Reports 2017', 'https://www.nature.com/articles/s41598-017-02161-w'], ['Australian Museum', 'https://australian.museum/learn/dinosaurs/fact-sheets/tyrannosaurus-rex/']]
  },
  {
    id: 'raptor', art: 'raptor', x: 2020, w: 330, name: 'Velociraptor', say: 'vel-OSS-ih-RAP-tor',
    nick: 'Vel', job: 'Courier at Presto Parcels', voice: { type: 'square', f0: 900, f1: 1500, dur: .22 },
    intro: "Special delivery! Don't tell the movies how small I really am.",
    meta: [['Lived', '75 to 71 million years ago'], ['Length', 'about the size of a turkey'], ['Diet', 'Meat']],
    facts: [
      "In real life I was about the size of a turkey. The big raptors in the movies were modelled on a larger cousin, Deinonychus.",
      "I had feathers! In 2007, scientists found quill knobs on a Velociraptor arm bone, the bumps where wing feathers anchor on birds today.",
      "A famous fossil from Mongolia, the Fighting Dinosaurs, shows a Velociraptor and a Protoceratops locked in battle when sand buried them."
    ],
    sources: [['Natural History Museum', 'https://www.nhm.ac.uk/discover/velociraptor-facts.html'], ['Turner et al., Science 2007', 'https://pubmed.ncbi.nlm.nih.gov/17885130/'], ['AMNH, Fighting Dinosaurs', 'https://www.amnh.org/exhibitions/fighting-dinos/the-fighting-dinosaurs']]
  },
  {
    id: 'steg', art: 'steg', x: 2780, w: 440, name: 'Stegosaurus', say: 'STEG-oh-SAWR-us',
    nick: 'Stella', job: 'Head gardener, Dino Park', voice: { type: 'triangle', f0: 260, f1: 180, dur: .4 },
    intro: "The tulips are coming in nicely. Mind the thagomizer, please.",
    meta: [['Lived', '155 to 145 million years ago'], ['Length', 'about 9 m (30 ft)'], ['Diet', 'Plants']],
    facts: [
      "I lived about 150 million years ago. T. rex lived closer in time to you than to me, with roughly 80 million years between us.",
      "My four tail spikes are nicknamed the thagomizer, a word from a 1982 Far Side cartoon by Gary Larson that paleontologists adopted.",
      "My big plates were probably for display, like a peacock's tail, and not mainly for armour or for soaking up the sun.",
      "My brain was about the size of a walnut, in a body as long as a bus."
    ],
    sources: [['American Museum of Natural History', 'https://tumblr.amnh.org/post/773848714591813632/did-you-know-humans-are-closer-to-t-rex-in-the'], ['Dinofacts', 'https://www.dinofacts.com/jurassic/stegosaur/stegosaurus'], ['Smithsonian Magazine', 'https://www.smithsonianmag.com/science-nature/stegosaurus-plate-debate-142166929/']]
  },
  {
    id: 'para', art: 'para', x: 3470, w: 380, name: 'Parasaurolophus', say: 'PAIR-uh-sawr-OL-uh-fus',
    nick: 'Para', job: 'Street musician, Roar Records', voice: { type: 'sawtooth', f0: 150, f1: 210, dur: .6, vibrato: 7 },
    intro: "Request a tune? My instrument comes built in.",
    meta: [['Lived', '76 to 73 million years ago'], ['Length', 'about 9.5 m (31 ft)'], ['Diet', 'Plants']],
    facts: [
      "My hollow crest could reach nearly 2 metres long, with tubes running from my nostrils to the tip and back down again.",
      "In the 1990s, scientists CT-scanned a fossil crest and simulated blowing air through it. The result was a low, rumbling call.",
      "Nobody knows my exact voice. The crest probably helped with calls and with recognising each other by sight."
    ],
    sources: [['Sandia National Laboratories', 'https://www.sandia.gov/labnews/1997/12/19/dinosaur-story/'], ['Britannica Kids', 'https://kids.britannica.com/students/article/Parasaurolophus/312897'], ['Smithsonian Magazine', 'https://www.smithsonianmag.com/science-nature/dinosaurian-snorkels-air-tanks-and-tubas-17220589/']]
  },
  {
    id: 'brachio', art: 'brachio', x: 4040, w: 470, name: 'Brachiosaurus', say: 'BRAK-ee-oh-SAWR-us',
    nick: 'Brach', job: 'Streetlamp technician', voice: { type: 'sine', f0: 90, f1: 60, dur: .8 },
    intro: "Nobody else can reach the streetlamps. Hold the ladder? Just kidding.",
    meta: [['Lived', 'about 155 to 150 million years ago'], ['Length', 'about 22 m (72 ft)'], ['Diet', 'Plants']],
    facts: [
      "My name means arm lizard, because my front legs were longer than my back legs. That gave me a sloping, giraffe-like back.",
      "I could raise my head about 12 metres above the ground, roughly the height of a four-story building.",
      "Old books said I lived underwater and breathed through the nostril openings on top of my skull. That was wrong: water pressure would have crushed my lungs, and my real nose was probably near the tip of my snout."
    ],
    sources: [['Natural History Museum', 'https://www.nhm.ac.uk/discover/dino-directory/Brachiosaurus.html'], ['Britannica', 'https://www.britannica.com/animal/Brachiosauridae'], ['National Geographic', 'https://www.nationalgeographic.com/science/article/pin-the-nose-on-the-dinosaur']]
  },
  {
    id: 'spino', art: 'spino', x: 4760, w: 420, name: 'Spinosaurus', say: 'SPY-no-SAWR-us',
    nick: 'Spino', job: 'Fishmonger, Sail Fish Market', voice: { type: 'sawtooth', f0: 200, f1: 100, dur: .5 },
    intro: "Catch of the day! I would say it's fresh, but it's the only kind I sell.",
    meta: [['Lived', 'about 97 to 95 million years ago'], ['Length', 'around 14 to 15 m (46 to 50 ft)'], ['Diet', 'Fish']],
    facts: [
      "I am the longest predatory dinosaur known, around 14 to 15 metres, longer than any T. rex.",
      "My sail was about 1.5 metres tall. Experts think it was for display or temperature control, and my crocodile-like snout was built for catching fish.",
      "My tail was shaped like a paddle. Scientists still argue about whether I swam, or mostly waded in the shallows like a giant heron.",
      "The original skeleton, found in Egypt in 1912, was destroyed when Munich was bombed in April 1944. A far more complete skeleton found in 2014 helped scientists rebuild the story."
    ],
    sources: [['Natural History Museum', 'https://www.nhm.ac.uk/discover/dino-directory/Spinosaurus.html'], ['Science News', 'https://www.sciencenews.org/article/dinosaur-spinosaurus-jurassic-swim'], ['Sereno et al., eLife 2022', 'https://elifesciences.org/articles/80092'], ['Cambridge, Journal of Paleontology', 'https://www.cambridge.org/core/journals/journal-of-paleontology/article/abs/new-information-regarding-the-holotype-of-spinosaurus-aegyptiacus-stromer-1915/9FDDB86D49787D067B6830F8F4BC0AEB']]
  }
];
