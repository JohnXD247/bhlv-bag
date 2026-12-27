// Every design in the app. To add one: put the file in designs/, add a line to PRESETS, add its name to a folder, and raise VERSION.
self.VERSION = 5;
self.PRESETS = [
  ['u1-strip-cruise.gif', 'The Strip'],
  ['u2-sphere.gif', 'Sphere'],
  ['u3-jackpot.gif', 'Jackpot'],
  ['u4-welcome-sign.gif', 'Welcome'],
  ['u5-upgrade.gif', 'Upgrade me'],
  ['u6-pemf-schumann.gif', 'PEMF owl'],
  ['u7-red-light.gif', 'Red light'],
  ['t1-bfr-muscle.gif', 'BFR'],
  ['t2-stronger-bones.gif', 'Bones'],
  ['t3-osteostrong-skeleton.gif', 'OsteoStrong'],
  ['t4-foundation-first.gif', 'Foundation'],
  ['t5-hydrogen.gif', 'Hydrogen'],
  ['t6-braintap-flex.gif', 'Brain flex'],
  ['t7-braintap-poolside.gif', 'Brain pool'],
  ['t8-owh-eagle.gif', 'OWH'],
  ['t9-jtf-k9s.gif', 'JTF K9s'],
  ['ta-chakra-wings.gif', 'Chakra'],
  ['tb-nevada-bfr.gif', 'Nevada'],
  ['tc-submariner.gif', 'Submariner'],
  ['s3-wtf-story.gif', 'WTF story'],
  ['s1-wtf-drips.gif', 'WTF drips'],
  ['s2-wtf-stamp.gif', 'WTF stamp'],
  ['s4-braintap-neon.gif', 'Brain neon'],
  ['s5-braintap-marquee.gif', 'Brain sign'],
  ['s6-recharging-cells.gif', 'Cells'],
  ['s7-american-made.gif', 'American'],
  ['s8-frequency.gif', 'Frequency'],
  ['01-logo-neon.gif', 'Vegas logo'],
  ['03-ask-me.gif', 'Ask me'],
  ['06-wellness-crew.gif', 'Vegas crew'],
  ['07-qr-code.png', 'QR soft'],
  ['09-qr-big.png', 'QR big'],
];
// A design can be in more than one folder.
self.FOLDERS = [
  ['Las Vegas', ['The Strip', 'Sphere', 'Welcome', 'Jackpot', 'Vegas logo', 'Vegas crew', 'Nevada']],
  ['BrainTap', ['Brain flex', 'Brain pool', 'Brain neon', 'Brain sign']],
  ['Light, water, energy', ['Red light', 'Cells', 'Hydrogen', 'PEMF owl', 'Frequency', 'Chakra', 'Upgrade me']],
  ['Muscle and bone', ['BFR', 'OsteoStrong', 'Foundation', 'Bones', 'Nevada', 'Upgrade me']],
  ['Veterans and K9s', ['American', 'OWH', 'JTF K9s', 'Submariner']],
  ['What the F&ck', ['WTF story', 'WTF drips', 'WTF stamp']],
  ['QR and questions', ['QR soft', 'QR big', 'Ask me']],
];
// CES 2027 day sets: tab, theme, designs in rotation order.
self.DAYS = [
  ['Mon 4','Media night at Mandalay: welcome to Vegas',['The Strip','Sphere','Welcome','Jackpot','Brain flex','QR soft']],
  ['Tue 5','Media day 2: brain and frequency',['Sphere','Frequency','Brain neon','PEMF owl','Brain pool','QR soft']],
  ['Wed 6','Opening day: light, water and energy',['Welcome','Red light','Hydrogen','Cells','Upgrade me','QR soft']],
  ['Thu 7','Strength day: muscle and bone',['Jackpot','BFR','OsteoStrong','Foundation','Bones','QR soft']],
  ['Fri 8','Heroes day: American made',['The Strip','American','OWH','JTF K9s','Submariner','Chakra','QR soft']],
  ['Sat 9','Finale: the greatest hits',['The Strip','WTF story','Sphere','Jackpot','Nevada','Vegas crew','QR soft']]];
