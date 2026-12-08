// Fictional sample data. age = minutes since posting.
const avatars = ['me.png', 'me2.png', 'me3.jpg', 'me4.png', 'me5.png'].map(f => `assets/icons/${f}`);

// Comment format: [user, avatar number, text, minutes ago, score]
const posts = [
  ['webdev','pixelpanda',35,412,'CSS Grid made my three-column layout painless','Three tracks, two media queries, and the sidebars behave.',[
    ['gridguru', 0, 'Grid plus minmax() is great.', 5, 12],
    ['divdaily', 1, 'Share the snippet please!', 12, 5],
    ['cssnewbie', 2, 'This finally made grid click for me.', 25, 3]
  ]],
  ['photography','rainframes',120,1280,'Monsoon morning in the hills','An illustration of the view I waited an hour for.',[
    ['lenslover', 3, 'Those layers are lovely.', 20, 18],
    ['hillwalker', 4, 'Which lens did you use?', 45, 7],
    ['monsoonmood', 0, 'The mist in the valley is perfect.', 90, 4]
  ],'hill.jpg'],
  ['cscareers','firstcommit',300,238,'What helped you land your first internship?','Should I polish two projects or build a third?',[
    ['devintern', 1, 'Polish them and write good READMEs.', 30, 22],
    ['hiringhana', 2, 'Two solid projects beat three half-finished ones.', 110, 15],
    ['bytebella', 3, 'Contribute to open source too, it helped me a lot.', 240, 6]
  ]],
  ['cooking','spicedrawer',600,96,'Toast your spices whole before grinding','Two minutes in a dry pan changes the whole curry.',[
    ['curryking', 4, 'Dry pan, medium heat, and wait for the smell.', 60, 14],
    ['masalamia', 0, 'Cumin and coriander seeds work best for this.', 180, 8],
    ['panfry', 1, 'Grind them fresh, the difference is huge.', 420, 3]
  ]],
  ['space','orbitnotes',1500,875,'Beginner tip: start with binoculars','Lunar craters are within reach of a steady pair.',[
    ['stargazer', 2, 'A tripod helps a lot.', 100, 16],
    ['lunarlee', 3, 'Seeing craters for the first time is unreal.', 600, 9],
    ['nebulanick', 4, '10x50 binoculars are a good starting size.', 1200, 5]
  ],'space.jpg'],
  ['books','dogear',2900,57,'Which book did you finish in one sitting?','Looking for something short for the weekend.',[
    ['pagefox', 0, 'Of Mice and Men is short and hits hard.', 200, 5],
    ['novelnora', 1, 'The Old Man and the Sea is an easy one-sitter.', 900, 4],
    ['readrex', 2, 'Try Animal Farm, I finished it in one evening.', 2400, 2]
  ]]
].map(([community, user, age, score, title, body, comments, image], i) => ({
  id: i + 1, community, user, age, score, title, body, open: false,
  comments: comments.map(([user, a, text, age, score]) => ({ user, avatar: avatars[a], text, age, score })),
  image: image && `assets/images/${image}`
}));

const icons = {
  webdev: 'assets/icons/computer.jpg',
  photography: 'assets/icons/image.jpg',
  cscareers: 'assets/icons/simple.jpg',
  cooking: 'assets/icons/cooking.webp',
  space: 'assets/icons/space.jpg',
  books: 'assets/icons/images.jpg'
};
const logo = name => `<img class="cimg" src="${icons[name]}" alt="">`;