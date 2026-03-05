export interface Question {
  id: number;
  type: 'math' | 'verbal' | 'pattern' | 'critical';
  difficulty: 'easy' | 'medium' | 'hard';
  question: {
    en: string;
    uz: string;
  };
  options: {
    en: string[];
    uz: string[];
  };
  correctAnswer: number;
  points: number;
}

export const questions: Question[] = [
  // MATH LOGIC - Easy (30 questions)
  {
    id: 1,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'If 3 + 5 = 8 and 8 + 2 = 10, what is 3 + 5 + 2?',
      uz: 'Agar 3 + 5 = 8 va 8 + 2 = 10 bo\'lsa, 3 + 5 + 2 necha?'
    },
    options: {
      en: ['8', '10', '12', '15'],
      uz: ['8', '10', '12', '15']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 2,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'What number comes next in the sequence: 2, 4, 6, 8, ?',
      uz: 'Ketma-ketlikda keyingi son qaysi: 2, 4, 6, 8, ?'
    },
    options: {
      en: ['9', '10', '11', '12'],
      uz: ['9', '10', '11', '12']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 3,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'If you have 12 apples and give away 1/3 of them, how many do you have left?',
      uz: 'Agar sizda 12 ta olma bo\'lsa va ularning 1/3 qismini bersangiz, qanchasi qoladi?'
    },
    options: {
      en: ['4', '6', '8', '9'],
      uz: ['4', '6', '8', '9']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 4,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'What is 15% of 200?',
      uz: '200 ning 15% qancha?'
    },
    options: {
      en: ['15', '20', '30', '35'],
      uz: ['15', '20', '30', '35']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 5,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'If a rectangle has a length of 8 and width of 5, what is its perimeter?',
      uz: 'Agar to\'rtburchakning uzunligi 8 va eni 5 bo\'lsa, uning perimetri qancha?'
    },
    options: {
      en: ['13', '26', '40', '80'],
      uz: ['13', '26', '40', '80']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 6,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'What is the next number: 1, 4, 9, 16, ?',
      uz: 'Keyingi son qaysi: 1, 4, 9, 16, ?'
    },
    options: {
      en: ['20', '21', '25', '36'],
      uz: ['20', '21', '25', '36']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 7,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'If x + 7 = 15, what is x?',
      uz: 'Agar x + 7 = 15 bo\'lsa, x necha?'
    },
    options: {
      en: ['6', '7', '8', '9'],
      uz: ['6', '7', '8', '9']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 8,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'How many minutes are in 2.5 hours?',
      uz: '2.5 soatda necha daqiqa bor?'
    },
    options: {
      en: ['120', '130', '150', '180'],
      uz: ['120', '130', '150', '180']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 9,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'What is 3 squared plus 4 squared?',
      uz: '3 ning kvadrati qo\'shilsa 4 ning kvadrati necha?'
    },
    options: {
      en: ['14', '25', '49', '12'],
      uz: ['14', '25', '49', '12']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 10,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'If you flip a coin twice, how many possible outcomes are there?',
      uz: 'Agar tangani ikki marta tashlasangiz, qancha natija bo\'lishi mumkin?'
    },
    options: {
      en: ['2', '3', '4', '6'],
      uz: ['2', '3', '4', '6']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 11,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'What is the average of 10, 20, and 30?',
      uz: '10, 20 va 30 ning o\'rtachasi qancha?'
    },
    options: {
      en: ['15', '20', '25', '30'],
      uz: ['15', '20', '25', '30']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 12,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'If a car travels 60 miles in 1 hour, how far will it travel in 2.5 hours?',
      uz: 'Agar mashina 1 soatda 60 mil bosib o\'tsa, 2.5 soatda qancha yo\'l bosadi?'
    },
    options: {
      en: ['120 miles', '150 miles', '180 miles', '200 miles'],
      uz: ['120 mil', '150 mil', '180 mil', '200 mil']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 13,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'What is 1/4 + 1/4?',
      uz: '1/4 + 1/4 nechaga teng?'
    },
    options: {
      en: ['1/8', '2/8', '1/2', '1'],
      uz: ['1/8', '2/8', '1/2', '1']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 14,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'How many edges does a cube have?',
      uz: 'Kubning nechta qirrasi bor?'
    },
    options: {
      en: ['6', '8', '10', '12'],
      uz: ['6', '8', '10', '12']
    },
    correctAnswer: 3,
    points: 2
  },
  {
    id: 15,
    type: 'math',
    difficulty: 'easy',
    question: {
      en: 'What is the product of 7 and 8?',
      uz: '7 va 8 ning ko\'paytmasi qancha?'
    },
    options: {
      en: ['15', '54', '56', '64'],
      uz: ['15', '54', '56', '64']
    },
    correctAnswer: 2,
    points: 2
  },
  // MATH LOGIC - Medium (15 questions)
  {
    id: 16,
    type: 'math',
    difficulty: 'medium',
    question: {
      en: 'If 5x - 3 = 22, what is the value of x?',
      uz: 'Agar 5x - 3 = 22 bo\'lsa, x ning qiymati qancha?'
    },
    options: {
      en: ['3', '4', '5', '6'],
      uz: ['3', '4', '5', '6']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 17,
    type: 'math',
    difficulty: 'medium',
    question: {
      en: 'What is the next number in the sequence: 3, 6, 11, 18, 27, ?',
      uz: 'Ketma-ketlikda keyingi son qaysi: 3, 6, 11, 18, 27, ?'
    },
    options: {
      en: ['36', '38', '40', '42'],
      uz: ['36', '38', '40', '42']
    },
    correctAnswer: 1,
    points: 4
  },
  {
    id: 18,
    type: 'math',
    difficulty: 'medium',
    question: {
      en: 'A store offers a 20% discount. If an item costs $80 after the discount, what was the original price?',
      uz: 'Do\'kon 20% chegirma qiladi. Agar chegirmadan keyin narx $80 bo\'lsa, asl narx qancha edi?'
    },
    options: {
      en: ['$96', '$100', '$104', '$120'],
      uz: ['$96', '$100', '$104', '$120']
    },
    correctAnswer: 1,
    points: 4
  },
  {
    id: 19,
    type: 'math',
    difficulty: 'medium',
    question: {
      en: 'If the ratio of boys to girls is 3:5 and there are 24 students total, how many are girls?',
      uz: 'Agar o\'g\'il bolalar va qizlar nisbati 3:5 bo\'lsa va jami 24 ta o\'quvchi bo\'lsa, qizlar soni qancha?'
    },
    options: {
      en: ['9', '12', '15', '18'],
      uz: ['9', '12', '15', '18']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 20,
    type: 'math',
    difficulty: 'medium',
    question: {
      en: 'What is the sum of the interior angles of a pentagon?',
      uz: 'Beshburchakning ichki burchaklari yig\'indisi qancha?'
    },
    options: {
      en: ['360°', '450°', '540°', '720°'],
      uz: ['360°', '450°', '540°', '720°']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 21,
    type: 'math',
    difficulty: 'medium',
    question: {
      en: 'If f(x) = 2x + 3, what is f(5)?',
      uz: 'Agar f(x) = 2x + 3 bo\'lsa, f(5) nechaga teng?'
    },
    options: {
      en: ['10', '11', '13', '15'],
      uz: ['10', '11', '13', '15']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 22,
    type: 'math',
    difficulty: 'medium',
    question: {
      en: 'A number increased by 40% equals 70. What is the original number?',
      uz: 'Son 40% ga oshirilganda 70 ga teng bo\'ladi. Asl son qancha?'
    },
    options: {
      en: ['42', '50', '56', '60'],
      uz: ['42', '50', '56', '60']
    },
    correctAnswer: 1,
    points: 4
  },
  {
    id: 23,
    type: 'math',
    difficulty: 'medium',
    question: {
      en: 'What is the probability of rolling an even number on a standard die?',
      uz: 'Oddiy zarda juft son tushish ehtimoli qancha?'
    },
    options: {
      en: ['1/6', '1/3', '1/2', '2/3'],
      uz: ['1/6', '1/3', '1/2', '2/3']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 24,
    type: 'math',
    difficulty: 'medium',
    question: {
      en: 'If a triangle has angles of 45° and 75°, what is the third angle?',
      uz: 'Agar uchburchakning burchaklari 45° va 75° bo\'lsa, uchinchi burchak qancha?'
    },
    options: {
      en: ['50°', '55°', '60°', '65°'],
      uz: ['50°', '55°', '60°', '65°']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 25,
    type: 'math',
    difficulty: 'medium',
    question: {
      en: 'What is 2^5 + 2^3?',
      uz: '2^5 + 2^3 nechaga teng?'
    },
    options: {
      en: ['36', '40', '48', '64'],
      uz: ['36', '40', '48', '64']
    },
    correctAnswer: 1,
    points: 4
  },
  // MATH LOGIC - Hard (10 questions)
  {
    id: 26,
    type: 'math',
    difficulty: 'hard',
    question: {
      en: 'If log₁₀(x) = 3, what is x?',
      uz: 'Agar log₁₀(x) = 3 bo\'lsa, x necha?'
    },
    options: {
      en: ['30', '100', '1000', '10000'],
      uz: ['30', '100', '1000', '10000']
    },
    correctAnswer: 2,
    points: 6
  },
  {
    id: 27,
    type: 'math',
    difficulty: 'hard',
    question: {
      en: 'The sum of two numbers is 100. Their difference is 30. What is the larger number?',
      uz: 'Ikki sonning yig\'indisi 100. Ularning farqi 30. Katta son qancha?'
    },
    options: {
      en: ['55', '60', '65', '70'],
      uz: ['55', '60', '65', '70']
    },
    correctAnswer: 2,
    points: 6
  },
  {
    id: 28,
    type: 'math',
    difficulty: 'hard',
    question: {
      en: 'What is the next term: 1, 1, 2, 3, 5, 8, 13, ?',
      uz: 'Keyingi had qaysi: 1, 1, 2, 3, 5, 8, 13, ?'
    },
    options: {
      en: ['18', '19', '20', '21'],
      uz: ['18', '19', '20', '21']
    },
    correctAnswer: 3,
    points: 6
  },
  {
    id: 29,
    type: 'math',
    difficulty: 'hard',
    question: {
      en: 'A population doubles every 5 years. If it starts at 1000, what will it be after 15 years?',
      uz: 'Aholi har 5 yilda ikki baravar ortadi. Agar 1000 dan boshlansa, 15 yildan keyin qancha bo\'ladi?'
    },
    options: {
      en: ['4000', '6000', '8000', '16000'],
      uz: ['4000', '6000', '8000', '16000']
    },
    correctAnswer: 2,
    points: 6
  },
  {
    id: 30,
    type: 'math',
    difficulty: 'hard',
    question: {
      en: 'If a:b = 2:3 and b:c = 4:5, what is a:c?',
      uz: 'Agar a:b = 2:3 va b:c = 4:5 bo\'lsa, a:c nisbati qanday?'
    },
    options: {
      en: ['8:15', '6:10', '4:5', '2:5'],
      uz: ['8:15', '6:10', '4:5', '2:5']
    },
    correctAnswer: 0,
    points: 6
  },
  // VERBAL REASONING - Easy (15 questions)
  {
    id: 31,
    type: 'verbal',
    difficulty: 'easy',
    question: {
      en: 'Which word does not belong with the others?',
      uz: 'Qaysi so\'z boshqalarga mos kelmaydi?'
    },
    options: {
      en: ['Apple', 'Banana', 'Carrot', 'Orange'],
      uz: ['Olma', 'Banan', 'Sabzi', 'Apelsin']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 32,
    type: 'verbal',
    difficulty: 'easy',
    question: {
      en: 'BOOK is to READING as FORK is to:',
      uz: 'KITOB O\'QISHga tenglashsa, VILKA nimaga teng?'
    },
    options: {
      en: ['Drawing', 'Eating', 'Writing', 'Cooking'],
      uz: ['Chizish', 'Ovqatlanish', 'Yozish', 'Pishirish']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 33,
    type: 'verbal',
    difficulty: 'easy',
    question: {
      en: 'Which word is the opposite of "ANCIENT"?',
      uz: '"QADIMIY" so\'zining antonimi qaysi?'
    },
    options: {
      en: ['Old', 'Modern', 'Historic', 'Classic'],
      uz: ['Eski', 'Zamonaviy', 'Tarixiy', 'Klassik']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 34,
    type: 'verbal',
    difficulty: 'easy',
    question: {
      en: 'Find the word that completes the analogy: Hot is to Cold as Up is to:',
      uz: 'Analogiyani to\'ldiring: Issiq - Sovuqqa, Yuqori - ...ga:',
    },
    options: {
      en: ['High', 'Low', 'Down', 'Warm'],
      uz: ['Baland', 'Past', 'Pastga', 'Iliq']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 35,
    type: 'verbal',
    difficulty: 'easy',
    question: {
      en: 'Which word means the same as "RAPID"?',
      uz: '"TEZKOR" so\'zining sinonimi qaysi?'
    },
    options: {
      en: ['Slow', 'Quick', 'Steady', 'Calm'],
      uz: ['Sekin', 'Tez', 'Barqaror', 'Sokin']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 36,
    type: 'verbal',
    difficulty: 'easy',
    question: {
      en: 'CAT is to KITTEN as DOG is to:',
      uz: 'MUSHUK - MUSHUKCHAga, IT - ...ga:'
    },
    options: {
      en: ['Cub', 'Puppy', 'Pup', 'Calf'],
      uz: ['Bola', 'Kuchukcha', 'Bola', 'Buzoq']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 37,
    type: 'verbal',
    difficulty: 'easy',
    question: {
      en: 'Which word does not belong: Happy, Joyful, Sad, Cheerful?',
      uz: 'Qaysi so\'z boshqalarga mos kelmaydi: Baxtli, Xursand, G\'amgin, Quvnoq?'
    },
    options: {
      en: ['Happy', 'Joyful', 'Sad', 'Cheerful'],
      uz: ['Baxtli', 'Xursand', 'G\'amgin', 'Quvnoq']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 38,
    type: 'verbal',
    difficulty: 'easy',
    question: {
      en: 'HAND is to GLOVE as FOOT is to:',
      uz: 'QO\'L - QO\'LQOPga, OYOQ - ...ga:'
    },
    options: {
      en: ['Leg', 'Toe', 'Sock', 'Ankle'],
      uz: ['Oyoq', 'Barmoq', 'Paypoq', 'To\'piq']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 39,
    type: 'verbal',
    difficulty: 'easy',
    question: {
      en: 'Which word is most similar to "GENEROUS"?',
      uz: '"SAXOVATLI" so\'ziga eng yaqin so\'z qaysi?'
    },
    options: {
      en: ['Selfish', 'Kind', 'Giving', 'Mean'],
      uz: ['Xudbinlik', 'Mehribon', 'Beradigan', 'Yomon']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 40,
    type: 'verbal',
    difficulty: 'easy',
    question: {
      en: 'BIRD is to NEST as HUMAN is to:',
      uz: 'QUSH - UYAga, INSON - ...ga:'
    },
    options: {
      en: ['Tree', 'House', 'Car', 'Sky'],
      uz: ['Daraxt', 'Uy', 'Mashina', 'Osmon']
    },
    correctAnswer: 1,
    points: 2
  },
  // VERBAL REASONING - Medium (10 questions)
  {
    id: 41,
    type: 'verbal',
    difficulty: 'medium',
    question: {
      en: 'PAINTER is to BRUSH as WRITER is to:',
      uz: 'RASSOM - MOYQALAMga, YOZUVCHI - ...ga:'
    },
    options: {
      en: ['Book', 'Pen', 'Paper', 'Story'],
      uz: ['Kitob', 'Qalam', 'Qog\'oz', 'Hikoya']
    },
    correctAnswer: 1,
    points: 4
  },
  {
    id: 42,
    type: 'verbal',
    difficulty: 'medium',
    question: {
      en: 'Which word is most different in meaning from the others?',
      uz: 'Qaysi so\'z ma\'no jihatidan boshqalardan farq qiladi?'
    },
    options: {
      en: ['Construct', 'Build', 'Demolish', 'Erect'],
      uz: ['Qurish', 'Barpo etish', 'Buzish', 'Tiklash']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 43,
    type: 'verbal',
    difficulty: 'medium',
    question: {
      en: 'MANUSCRIPT is to AUTHOR as SYMPHONY is to:',
      uz: 'QOLYOZMA - MUALLIFga, SIMFONIYA - ...ga:'
    },
    options: {
      en: ['Orchestra', 'Composer', 'Conductor', 'Musician'],
      uz: ['Orkestr', 'Bastakor', 'Dirijyor', 'Musiqachi']
    },
    correctAnswer: 1,
    points: 4
  },
  {
    id: 44,
    type: 'verbal',
    difficulty: 'medium',
    question: {
      en: 'Which word does not belong: Whisper, Shout, Silent, Yell?',
      uz: 'Qaysi so\'z mos kelmaydi: Shivirlamoq, Qichqirmoq, Jim, Baqirmoq?'
    },
    options: {
      en: ['Whisper', 'Shout', 'Silent', 'Yell'],
      uz: ['Shivirlamoq', 'Qichqirmoq', 'Jim', 'Baqirmoq']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 45,
    type: 'verbal',
    difficulty: 'medium',
    question: {
      en: 'ARCHIPELAGO is to ISLANDS as CONSTELLATION is to:',
      uz: 'OROLLAR GURUHI - OROLLARga, YULDUZ TURKUMI - ...ga:'
    },
    options: {
      en: ['Sky', 'Stars', 'Universe', 'Night'],
      uz: ['Osmon', 'Yulduzlar', 'Koinot', 'Tun']
    },
    correctAnswer: 1,
    points: 4
  },
  // VERBAL REASONING - Hard (5 questions)
  {
    id: 46,
    type: 'verbal',
    difficulty: 'hard',
    question: {
      en: 'EPHEMERAL is to PERMANENT as CACOPHONY is to:',
      uz: 'VAQTINCHALIK - DOIMIYga, SHOVQIN-SURON - ...ga:'
    },
    options: {
      en: ['Noise', 'Harmony', 'Discord', 'Sound'],
      uz: ['Shovqin', 'Uyg\'unlik', 'Kelishmovchilik', 'Ovoz']
    },
    correctAnswer: 1,
    points: 6
  },
  {
    id: 47,
    type: 'verbal',
    difficulty: 'hard',
    question: {
      en: 'Which word pair has a similar relationship to ICONOCLAST:TRADITION?',
      uz: 'Qaysi juft YANGILIKCHI:AN\'ANA ga o\'xshash munosabatga ega?'
    },
    options: {
      en: ['Artist:Painting', 'Rebel:Convention', 'Scholar:Book', 'Teacher:Student'],
      uz: ['Rassom:Rasm', 'Isyonchi:Qoida', 'Olim:Kitob', 'O\'qituvchi:O\'quvchi']
    },
    correctAnswer: 1,
    points: 6
  },
  {
    id: 48,
    type: 'verbal',
    difficulty: 'hard',
    question: {
      en: 'LACONIC is to VERBOSE as SPARTAN is to:',
      uz: 'QISQA - SO\'ZAMOLga, SODDA - ...ga:'
    },
    options: {
      en: ['Simple', 'Luxurious', 'Greek', 'Military'],
      uz: ['Oddiy', 'Hashamatli', 'Yunoncha', 'Harbiy']
    },
    correctAnswer: 1,
    points: 6
  },
  {
    id: 49,
    type: 'verbal',
    difficulty: 'hard',
    question: {
      en: 'Which word is most nearly opposite in meaning to "AMELIORATE"?',
      uz: '"YAXSHILAMOQ" so\'ziga eng qarama-qarshi ma\'no qaysi?'
    },
    options: {
      en: ['Improve', 'Worsen', 'Change', 'Maintain'],
      uz: ['Yaxshilash', 'Yomonlashtirish', 'O\'zgartirish', 'Saqlamoq']
    },
    correctAnswer: 1,
    points: 6
  },
  {
    id: 50,
    type: 'verbal',
    difficulty: 'hard',
    question: {
      en: 'ENTROPY is to ORDER as ATROPHY is to:',
      uz: 'ENTROPIYA - TARTIBga, ATROFIYA - ...ga:'
    },
    options: {
      en: ['Decay', 'Growth', 'Muscle', 'Weakness'],
      uz: ['Emirilish', 'O\'sish', 'Mushak', 'Zaiflik']
    },
    correctAnswer: 1,
    points: 6
  },
  // PATTERN LOGIC - Easy (15 questions)
  {
    id: 51,
    type: 'pattern',
    difficulty: 'easy',
    question: {
      en: 'What comes next: A, C, E, G, ?',
      uz: 'Keyingisi nima: A, C, E, G, ?'
    },
    options: {
      en: ['H', 'I', 'J', 'K'],
      uz: ['H', 'I', 'J', 'K']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 52,
    type: 'pattern',
    difficulty: 'easy',
    question: {
      en: 'Complete the pattern: 1, 2, 4, 7, 11, ?',
      uz: 'Naqshni to\'ldiring: 1, 2, 4, 7, 11, ?'
    },
    options: {
      en: ['14', '15', '16', '17'],
      uz: ['14', '15', '16', '17']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 53,
    type: 'pattern',
    difficulty: 'easy',
    question: {
      en: 'What comes next: Z, X, V, T, ?',
      uz: 'Keyingisi nima: Z, X, V, T, ?'
    },
    options: {
      en: ['R', 'S', 'Q', 'P'],
      uz: ['R', 'S', 'Q', 'P']
    },
    correctAnswer: 0,
    points: 2
  },
  {
    id: 54,
    type: 'pattern',
    difficulty: 'easy',
    question: {
      en: 'Find the pattern: 2, 6, 18, 54, ?',
      uz: 'Naqshni toping: 2, 6, 18, 54, ?'
    },
    options: {
      en: ['108', '162', '216', '324'],
      uz: ['108', '162', '216', '324']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 55,
    type: 'pattern',
    difficulty: 'easy',
    question: {
      en: 'What comes next: AB, CD, EF, GH, ?',
      uz: 'Keyingisi nima: AB, CD, EF, GH, ?'
    },
    options: {
      en: ['HI', 'IJ', 'JK', 'KL'],
      uz: ['HI', 'IJ', 'JK', 'KL']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 56,
    type: 'pattern',
    difficulty: 'easy',
    question: {
      en: 'Complete: 5, 10, 20, 40, ?',
      uz: 'To\'ldiring: 5, 10, 20, 40, ?'
    },
    options: {
      en: ['60', '70', '80', '100'],
      uz: ['60', '70', '80', '100']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 57,
    type: 'pattern',
    difficulty: 'easy',
    question: {
      en: 'What is missing: 3, 9, 27, ?, 243',
      uz: 'Nima yetishmayapti: 3, 9, 27, ?, 243'
    },
    options: {
      en: ['54', '72', '81', '90'],
      uz: ['54', '72', '81', '90']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 58,
    type: 'pattern',
    difficulty: 'easy',
    question: {
      en: 'Find next: 1A, 2B, 3C, 4D, ?',
      uz: 'Keyingisini toping: 1A, 2B, 3C, 4D, ?'
    },
    options: {
      en: ['5E', '5F', '6E', '4E'],
      uz: ['5E', '5F', '6E', '4E']
    },
    correctAnswer: 0,
    points: 2
  },
  {
    id: 59,
    type: 'pattern',
    difficulty: 'easy',
    question: {
      en: 'What comes next: 100, 90, 81, 73, ?',
      uz: 'Keyingisi nima: 100, 90, 81, 73, ?'
    },
    options: {
      en: ['64', '65', '66', '67'],
      uz: ['64', '65', '66', '67']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 60,
    type: 'pattern',
    difficulty: 'easy',
    question: {
      en: 'Complete the series: J, F, M, A, M, ?',
      uz: 'Ketma-ketlikni to\'ldiring: Y, F, M, A, M, ?'
    },
    options: {
      en: ['J', 'A', 'S', 'O'],
      uz: ['I', 'I', 'S', 'O']
    },
    correctAnswer: 0,
    points: 2
  },
  // PATTERN LOGIC - Medium (10 questions)
  {
    id: 61,
    type: 'pattern',
    difficulty: 'medium',
    question: {
      en: 'Find the pattern: 2, 5, 11, 23, 47, ?',
      uz: 'Naqshni toping: 2, 5, 11, 23, 47, ?'
    },
    options: {
      en: ['91', '93', '95', '97'],
      uz: ['91', '93', '95', '97']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 62,
    type: 'pattern',
    difficulty: 'medium',
    question: {
      en: 'What completes: AZ, BY, CX, DW, ?',
      uz: 'Nima to\'ldiradi: AZ, BY, CX, DW, ?'
    },
    options: {
      en: ['EU', 'EV', 'FV', 'FU'],
      uz: ['EU', 'EV', 'FV', 'FU']
    },
    correctAnswer: 1,
    points: 4
  },
  {
    id: 63,
    type: 'pattern',
    difficulty: 'medium',
    question: {
      en: 'Find: 1, 4, 9, 16, 25, 36, ?',
      uz: 'Toping: 1, 4, 9, 16, 25, 36, ?'
    },
    options: {
      en: ['42', '45', '49', '52'],
      uz: ['42', '45', '49', '52']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 64,
    type: 'pattern',
    difficulty: 'medium',
    question: {
      en: 'Complete: 3, 5, 9, 17, 33, ?',
      uz: 'To\'ldiring: 3, 5, 9, 17, 33, ?'
    },
    options: {
      en: ['57', '63', '65', '67'],
      uz: ['57', '63', '65', '67']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 65,
    type: 'pattern',
    difficulty: 'medium',
    question: {
      en: 'What comes next: ACE, FHJ, KMO, ?',
      uz: 'Keyingisi nima: ACE, FHJ, KMO, ?'
    },
    options: {
      en: ['PQR', 'PRT', 'PRS', 'PSU'],
      uz: ['PQR', 'PRT', 'PRS', 'PSU']
    },
    correctAnswer: 1,
    points: 4
  },
  // PATTERN LOGIC - Hard (5 questions)
  {
    id: 66,
    type: 'pattern',
    difficulty: 'hard',
    question: {
      en: 'Find: 1, 8, 27, 64, 125, ?',
      uz: 'Toping: 1, 8, 27, 64, 125, ?'
    },
    options: {
      en: ['196', '216', '256', '343'],
      uz: ['196', '216', '256', '343']
    },
    correctAnswer: 1,
    points: 6
  },
  {
    id: 67,
    type: 'pattern',
    difficulty: 'hard',
    question: {
      en: 'Complete: 2, 3, 5, 7, 11, 13, ?',
      uz: 'To\'ldiring: 2, 3, 5, 7, 11, 13, ?'
    },
    options: {
      en: ['15', '17', '19', '21'],
      uz: ['15', '17', '19', '21']
    },
    correctAnswer: 1,
    points: 6
  },
  {
    id: 68,
    type: 'pattern',
    difficulty: 'hard',
    question: {
      en: 'Find the next: 1, 3, 6, 10, 15, 21, ?',
      uz: 'Keyingisini toping: 1, 3, 6, 10, 15, 21, ?'
    },
    options: {
      en: ['25', '27', '28', '30'],
      uz: ['25', '27', '28', '30']
    },
    correctAnswer: 2,
    points: 6
  },
  {
    id: 69,
    type: 'pattern',
    difficulty: 'hard',
    question: {
      en: 'What completes: 0, 1, 1, 2, 3, 5, 8, ?',
      uz: 'Nima to\'ldiradi: 0, 1, 1, 2, 3, 5, 8, ?'
    },
    options: {
      en: ['11', '12', '13', '14'],
      uz: ['11', '12', '13', '14']
    },
    correctAnswer: 2,
    points: 6
  },
  {
    id: 70,
    type: 'pattern',
    difficulty: 'hard',
    question: {
      en: 'Find: 2, 6, 12, 20, 30, 42, ?',
      uz: 'Toping: 2, 6, 12, 20, 30, 42, ?'
    },
    options: {
      en: ['52', '54', '56', '58'],
      uz: ['52', '54', '56', '58']
    },
    correctAnswer: 2,
    points: 6
  },
  // CRITICAL THINKING - Easy (15 questions)
  {
    id: 71,
    type: 'critical',
    difficulty: 'easy',
    question: {
      en: 'If all roses are flowers, and some flowers fade quickly, which statement must be true?',
      uz: 'Agar barcha atirgullar gul bo\'lsa va ba\'zi gullar tez so\'lsa, qaysi gap to\'g\'ri?'
    },
    options: {
      en: ['All roses fade quickly', 'Some roses may fade quickly', 'No roses fade quickly', 'Roses are not flowers'],
      uz: ['Barcha atirgullar tez so\'ladi', 'Ba\'zi atirgullar tez so\'lishi mumkin', 'Hech bir atirgul tez so\'lmaydi', 'Atirgullar gul emas']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 72,
    type: 'critical',
    difficulty: 'easy',
    question: {
      en: 'Tom is taller than Jack. Jack is taller than Sam. Who is the shortest?',
      uz: 'Tom Jekdan baland. Jek Semdan baland. Kim eng past?'
    },
    options: {
      en: ['Tom', 'Jack', 'Sam', 'Cannot determine'],
      uz: ['Tom', 'Jek', 'Sem', 'Aniqlab bo\'lmaydi']
    },
    correctAnswer: 2,
    points: 2
  },
  {
    id: 73,
    type: 'critical',
    difficulty: 'easy',
    question: {
      en: 'If it rains, the ground gets wet. The ground is wet. What can we conclude?',
      uz: 'Agar yomg\'ir yog\'sa, yer ho\'l bo\'ladi. Yer ho\'l. Nima xulosa qilish mumkin?'
    },
    options: {
      en: ['It definitely rained', 'It might have rained', 'It did not rain', 'The sun is shining'],
      uz: ['Albatta yomg\'ir yog\'di', 'Yomg\'ir yog\'gan bo\'lishi mumkin', 'Yomg\'ir yog\'madi', 'Quyosh porlayapti']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 74,
    type: 'critical',
    difficulty: 'easy',
    question: {
      en: 'All doctors study medicine. Maria studies medicine. What can we conclude?',
      uz: 'Barcha shifokorlar tibbiyot o\'qiydi. Mariya tibbiyot o\'qiyapti. Nima xulosa qilish mumkin?'
    },
    options: {
      en: ['Maria is definitely a doctor', 'Maria might become a doctor', 'Maria is not a doctor', 'Maria hates medicine'],
      uz: ['Mariya albatta shifokor', 'Mariya shifokor bo\'lishi mumkin', 'Mariya shifokor emas', 'Mariya tibbiyotni yoqtirmaydi']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 75,
    type: 'critical',
    difficulty: 'easy',
    question: {
      en: 'In a race, Ali finished before Ben, and Ben finished before Carlos. Who won?',
      uz: 'Poygada Ali Bendan oldin, Ben Karlosdan oldin tugadi. Kim g\'olib bo\'ldi?'
    },
    options: {
      en: ['Ali', 'Ben', 'Carlos', 'Cannot determine'],
      uz: ['Ali', 'Ben', 'Karlos', 'Aniqlab bo\'lmaydi']
    },
    correctAnswer: 0,
    points: 2
  },
  {
    id: 76,
    type: 'critical',
    difficulty: 'easy',
    question: {
      en: 'No cats can fly. Felix is a cat. What can we conclude?',
      uz: 'Hech bir mushuk ucha olmaydi. Feliks mushuk. Nima xulosa qilish mumkin?'
    },
    options: {
      en: ['Felix can fly', 'Felix cannot fly', 'Felix might fly', 'Felix is a bird'],
      uz: ['Feliks ucha oladi', 'Feliks ucha olmaydi', 'Feliks uchishi mumkin', 'Feliks qush']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 77,
    type: 'critical',
    difficulty: 'easy',
    question: {
      en: 'If today is Monday, what day was it 3 days ago?',
      uz: 'Agar bugun dushanba bo\'lsa, 3 kun oldin qanday kun edi?'
    },
    options: {
      en: ['Thursday', 'Friday', 'Saturday', 'Sunday'],
      uz: ['Payshanba', 'Juma', 'Shanba', 'Yakshanba']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 78,
    type: 'critical',
    difficulty: 'easy',
    question: {
      en: 'A is the father of B. B is the father of C. What is A to C?',
      uz: 'A - B ning otasi. B - C ning otasi. A C ga nima bo\'ladi?'
    },
    options: {
      en: ['Father', 'Grandfather', 'Uncle', 'Brother'],
      uz: ['Ota', 'Buva', 'Tog\'a', 'Aka']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 79,
    type: 'critical',
    difficulty: 'easy',
    question: {
      en: 'All birds have wings. Penguins are birds. What can we conclude?',
      uz: 'Barcha qushlarda qanotlar bor. Pingvinlar qush. Nima xulosa qilish mumkin?'
    },
    options: {
      en: ['Penguins can fly', 'Penguins have wings', 'Penguins have no wings', 'Penguins are not birds'],
      uz: ['Pingvinlar ucha oladi', 'Pingvinlarda qanotlar bor', 'Pingvinlarda qanotlar yo\'q', 'Pingvinlar qush emas']
    },
    correctAnswer: 1,
    points: 2
  },
  {
    id: 80,
    type: 'critical',
    difficulty: 'easy',
    question: {
      en: 'If you study hard, you will pass. You did not pass. What can we conclude?',
      uz: 'Agar ko\'p o\'qisangiz, o\'tasiz. Siz o\'tmadingiz. Nima xulosa qilish mumkin?'
    },
    options: {
      en: ['You studied hard', 'You did not study hard', 'The exam was hard', 'You cheated'],
      uz: ['Siz ko\'p o\'qidingiz', 'Siz ko\'p o\'qimadingiz', 'Imtihon qiyin edi', 'Siz ko\'chirdingiz']
    },
    correctAnswer: 1,
    points: 2
  },
  // CRITICAL THINKING - Medium (10 questions)
  {
    id: 81,
    type: 'critical',
    difficulty: 'medium',
    question: {
      en: 'Five people are sitting in a row. A is not next to B. B is next to C. C is in the middle. D is at one end. Where is E?',
      uz: 'Besh kishi qatorda o\'tiribdi. A - B yonida emas. B - C yonida. C o\'rtada. D bir chekkada. E qayerda?'
    },
    options: {
      en: ['Next to A', 'Next to D', 'In the middle', 'At the other end'],
      uz: ['A yonida', 'D yonida', 'O\'rtada', 'Boshqa chekkada']
    },
    correctAnswer: 3,
    points: 4
  },
  {
    id: 82,
    type: 'critical',
    difficulty: 'medium',
    question: {
      en: 'A clock shows 3:15. What is the angle between the hour and minute hands?',
      uz: 'Soat 3:15 ni ko\'rsatmoqda. Soat va daqiqa mili orasidagi burchak qancha?'
    },
    options: {
      en: ['0°', '7.5°', '15°', '22.5°'],
      uz: ['0°', '7.5°', '15°', '22.5°']
    },
    correctAnswer: 1,
    points: 4
  },
  {
    id: 83,
    type: 'critical',
    difficulty: 'medium',
    question: {
      en: 'Statement: "All that glitters is not gold." This means:',
      uz: 'Gap: "Yaltiraydigan hamma narsa oltin emas." Bu nimani anglatadi:'
    },
    options: {
      en: ['Nothing that glitters is gold', 'Some things that glitter may not be gold', 'All gold glitters', 'Gold never glitters'],
      uz: ['Yaltiraydigan hech narsa oltin emas', 'Ba\'zi yaltiraydigan narsalar oltin bo\'lmasligi mumkin', 'Barcha oltin yaltiraydi', 'Oltin hech qachon yaltiramaydi']
    },
    correctAnswer: 1,
    points: 4
  },
  {
    id: 84,
    type: 'critical',
    difficulty: 'medium',
    question: {
      en: 'If A implies B, and B implies C, then A implies:',
      uz: 'Agar A B ni anglatsa va B C ni anglatsa, A nimani anglatadi:'
    },
    options: {
      en: ['Only B', 'Only C', 'Both B and C', 'Neither B nor C'],
      uz: ['Faqat B', 'Faqat C', 'B va C ikkalasini', 'Na B na C']
    },
    correctAnswer: 2,
    points: 4
  },
  {
    id: 85,
    type: 'critical',
    difficulty: 'medium',
    question: {
      en: 'In a certain code, FRIEND is written as HUMGPF. How is CANDLE written?',
      uz: 'Ma\'lum bir kodda FRIEND HUMGPF deb yoziladi. CANDLE qanday yoziladi?'
    },
    options: {
      en: ['EDRIRL', 'DCPFMG', 'ECPFNG', 'EDRFNE'],
      uz: ['EDRIRL', 'DCPFMG', 'ECPFNG', 'EDRFNE']
    },
    correctAnswer: 2,
    points: 4
  },
  // CRITICAL THINKING - Hard (5 questions)
  {
    id: 86,
    type: 'critical',
    difficulty: 'hard',
    question: {
      en: 'A tells the truth on Monday, Tuesday, and Wednesday, but lies on other days. B tells the truth on Thursday, Friday, and Saturday, but lies on other days. If both say "Yesterday I lied," what day is it?',
      uz: 'A dushanba, seshanba, chorshanba kunlari rost gapiradi, boshqa kunlari yolg\'on. B payshanba, juma, shanba kunlari rost gapiradi, boshqa kunlari yolg\'on. Agar ikkalasi "Kecha men yolg\'on gapirdim" desa, bugun qanday kun?'
    },
    options: {
      en: ['Monday', 'Thursday', 'Sunday', 'Friday'],
      uz: ['Dushanba', 'Payshanba', 'Yakshanba', 'Juma']
    },
    correctAnswer: 1,
    points: 6
  },
  {
    id: 87,
    type: 'critical',
    difficulty: 'hard',
    question: {
      en: 'In a group of 100 people, 75 speak English, 60 speak French, and 45 speak both. How many speak neither?',
      uz: '100 kishilik guruhda 75 tasi ingliz tilida, 60 tasi fransuz tilida gaplashadi va 45 tasi ikkala tilda ham gaplashadi. Nechtasi hech birida gaplashmaydi?'
    },
    options: {
      en: ['5', '10', '15', '20'],
      uz: ['5', '10', '15', '20']
    },
    correctAnswer: 1,
    points: 6
  },
  {
    id: 88,
    type: 'critical',
    difficulty: 'hard',
    question: {
      en: 'Three boxes are labeled "Apples," "Oranges," and "Mixed." All labels are wrong. You pick one fruit from the "Mixed" box and it is an apple. What does the "Oranges" box contain?',
      uz: 'Uchta quti "Olmalar," "Apelsinlar," va "Aralash" deb belgilangan. Barcha yorliqlar noto\'g\'ri. Siz "Aralash" qutisidan bitta meva olasiz va u olma. "Apelsinlar" qutisida nima bor?'
    },
    options: {
      en: ['Apples', 'Oranges', 'Mixed', 'Cannot determine'],
      uz: ['Olmalar', 'Apelsinlar', 'Aralash', 'Aniqlab bo\'lmaydi']
    },
    correctAnswer: 2,
    points: 6
  },
  {
    id: 89,
    type: 'critical',
    difficulty: 'hard',
    question: {
      en: 'A man has to get a fox, a chicken, and a bag of grain across a river. He can only take one item at a time. If left alone, the fox will eat the chicken, and the chicken will eat the grain. What is the minimum number of crossings needed?',
      uz: 'Bir odam tulki, tovuq va bir qop donni daryodan o\'tkazishi kerak. U bir vaqtda faqat bitta narsani olib o\'ta oladi. Yolg\'iz qoldirilsa, tulki tovuqni, tovuq esa donni yeydi. Eng kam necha marta o\'tish kerak?'
    },
    options: {
      en: ['5', '7', '9', '11'],
      uz: ['5', '7', '9', '11']
    },
    correctAnswer: 1,
    points: 6
  },
  {
    id: 90,
    type: 'critical',
    difficulty: 'hard',
    question: {
      en: 'In a room, there are 3 light switches outside. Each controls one of 3 bulbs inside. You can only enter the room once. How can you determine which switch controls which bulb?',
      uz: 'Xonada tashqarida 3 ta chiroq kaliti bor. Har biri ichkaridagi 3 ta lampalardan birini boshqaradi. Siz xonaga faqat bir marta kirishingiz mumkin. Qaysi kalit qaysi lampani boshqarishini qanday aniqlash mumkin?'
    },
    options: {
      en: ['Turn on 1, wait, turn off, turn on 2, enter', 'Turn on all 3 at once', 'It is impossible', 'Turn on 1, enter, check, repeat'],
      uz: ['1-ni yoqing, kuting, o\'chiring, 2-ni yoqing, kiring', 'Barcha 3 tasini bir vaqtda yoqing', 'Bu imkonsiz', '1-ni yoqing, kiring, tekshiring, takrorlang']
    },
    correctAnswer: 0,
    points: 6
  }
];

// Helper function to get random questions
export function getRandomQuestions(count: number = 25, usedIds: number[] = []): Question[] {
  const availableQuestions = questions.filter(q => !usedIds.includes(q.id));
  
  // If not enough available questions, reset and use all
  const questionsToUse = availableQuestions.length >= count ? availableQuestions : questions;
  
  // Shuffle and take required count
  const shuffled = [...questionsToUse].sort(() => Math.random() - 0.5);
  
  // Try to balance difficulty: 8 easy, 10 medium, 7 hard
  const easy = shuffled.filter(q => q.difficulty === 'easy');
  const medium = shuffled.filter(q => q.difficulty === 'medium');
  const hard = shuffled.filter(q => q.difficulty === 'hard');
  
  const selected: Question[] = [
    ...easy.slice(0, Math.min(8, easy.length)),
    ...medium.slice(0, Math.min(10, medium.length)),
    ...hard.slice(0, Math.min(7, hard.length)),
  ];
  
  // Fill remaining if needed
  while (selected.length < count) {
    const remaining = shuffled.filter(q => !selected.includes(q));
    if (remaining.length === 0) break;
    selected.push(remaining[0]);
  }
  
  // Final shuffle and return
  return selected.sort(() => Math.random() - 0.5).slice(0, count);
}

// Calculate IQ score
type AnswerEntry = { questionId: number; selectedAnswer: number; timeSpent: number };

export function calculateIQ(
  questions: Question[],
  answers: AnswerEntry[],
  totalTime: number
): { iq: number; category: string; strengths: Record<string, number> } {
  if (!questions.length) {
    return { iq: 70, category: 'Below Average', strengths: { math: 0, verbal: 0, pattern: 0, critical: 0 } };
  }

  const answerMap = new Map<number, AnswerEntry>();
  answers?.forEach(a => answerMap.set(a.questionId, a));

  let totalPoints = 0;
  let earnedPoints = 0;
  const categoryCorrect: Record<string, number> = { math: 0, verbal: 0, pattern: 0, critical: 0 };
  const categoryTotal: Record<string, number> = { math: 0, verbal: 0, pattern: 0, critical: 0 };
  
  questions.forEach(q => {
    totalPoints += q.points;
    categoryTotal[q.type]++;
    const userAnswer = answerMap.get(q.id);
    if (userAnswer?.selectedAnswer === q.correctAnswer) {
      earnedPoints += q.points;
      categoryCorrect[q.type]++;
    }
  });
  
  // Base IQ calculation
  const accuracy = earnedPoints / totalPoints;
  let baseIQ = 70 + (accuracy * 90); // Range: 70-160
  
  // Time bonus/penalty (15 min = 900 seconds ideal)
  if (Number.isFinite(totalTime) && totalTime > 0) {
    const timePerQuestion = totalTime / questions.length;
    if (timePerQuestion < 20) {
      baseIQ += 5; // Fast and accurate
    } else if (timePerQuestion > 45) {
      baseIQ -= 3; // Slow
    }
  }
  
  // Difficulty bonus
  const hardQuestions = questions.filter(q => q.difficulty === 'hard');
  const hardCorrect = hardQuestions.filter(q => answerMap.get(q.id)?.selectedAnswer === q.correctAnswer).length;
  baseIQ += (hardCorrect / Math.max(hardQuestions.length, 1)) * 10;
  
  // Ensure bounds
  const iq = Math.min(160, Math.max(70, Math.round(baseIQ)));
  
  // Determine category
  let category: string;
  if (iq >= 140) category = 'Genius';
  else if (iq >= 120) category = 'Gifted';
  else if (iq >= 110) category = 'Above Average';
  else if (iq >= 90) category = 'Average';
  else category = 'Below Average';
  
  // Calculate strengths
  const strengths: Record<string, number> = {};
  for (const type of Object.keys(categoryCorrect)) {
    strengths[type] = categoryTotal[type] > 0 
      ? Math.round((categoryCorrect[type] / categoryTotal[type]) * 100) 
      : 0;
  }
  
  return { iq, category, strengths };
}
