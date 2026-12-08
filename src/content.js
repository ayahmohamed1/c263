// ★ EDIT THIS FILE ONLY ★

const content = {
  // --- Background music ---
  // Put your .mp3 file in public/music/ and set the filename here
  // Set to null to hide the music button
  music: '/music/music.mp3',

  memories: {
    title: 'our memories',
    nextButton: 'SEE A LETTER',
    images: [
      { src: '/images/memory1.jpg', label: '❤️', tag: 'my fav' },
      { src: '/images/memory2.jpg', label: '❤️', tag: 'cute' },
      { src: '/images/memory3.jpg', label: '❤️', tag: 'forever' },
      { src: '/images/memory4.jpg', label: '❤️', tag: 'love' },
    ],
  },



  flowers: {
    title: 'for you',
    flowerName: 'TULIP',
    flowerSubtitle: 'just like you — rare & beautiful',
    poems: [
      `"Till death do us part💕"`,
      `"I don't know how to be without you, El."`,
      `"Everything sweet and beautiful reminds me of you 🌷"`,
      `“I can't see anything that I don't like about you”❤️`,
      `"Moon of my life 😘"`,
      `"I could die right now, Clem. I'm just... happy. I've never felt that before."`,
      `"Me and you, P4L🥰"`,
      `"We stick together. No matter what."`,
    ],
  },

  song: {
    title: 'our song',
    nextButton: 'A VIRTUAL FLOWERS FOR YOU',
    // Put your .mp3 in public/music/ and update this path:
    audioSrc: '/music/music.mp3',
    remindsText: 'this song always makes me think of you',
    songTitle: 'our song',
    artist: 'for you 🎵',
    highlight: 'every lyric feels like us 💕',
  },

  letter: {
    title: 'a letter',
    nextButton: 'A SONG FOR YOU',
    message: ` 
    النهاردة من احلي ايامي مش عشان عيد ميلادك اكتر ايام السنة بحبها لا كمان اول عيد ميلاد لينا مع بعض و اول مناسبة مهمة واحنا مع بعض قدام الناس كلها يارب السنة الجاية نحتفل بيه مع بعض في بيت واحد ، ممتن و مبسوط اوي بال ٣ سنين اللي عدو دول عشان عيشتهم معاكي يحبيبة قلبي عيشت معاكي كل حاجة حلوة و عدينا بالوحش يارب دايما مع بعض يحبيبتي ، كل سنة وانتي معايا و منورة حياتي يخطيبتي كل سنة و حبي ليكي بيزيد و بيكبر والله هتفضلي احلي و اجمل حاجة حصلتلي و بتعوضني عن كل الوحش اللي بشوفه تقريبا كدة خدت حظي في الدنيا فيكي . بحبك بحبك بحبك يحبوبتي😘❤️❤️
`,
    signoff: 'I love you always,',
    signature: 'Your love ♡',
  },


}

export default content
