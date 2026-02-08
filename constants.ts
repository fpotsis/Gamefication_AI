
import { Reaction, Theme } from './types';

// Singer mapping based on local images folder. 
// Standardized to use 'images/' prefix for local assets.
export const CORRECT_REACTIONS: Reaction[] = [
  
  {
    singer: 'Konstantinos Argyros',
    imageUrl: 'https://res.cloudinary.com/ddsfaaie0/image/upload/v1770540474/Argyros_ikfvbt.jpg',
    messages: {
      el: "ΕΛΠΙΔΑ... για ένα τέλειο σκορ!",
      ro: "SPERANȚĂ... για ένα τέλειο σκορ!",
      en: "HOPE... for a perfect score!"
    }
  },
  {
    singer: 'Inna',
    imageUrl: 'https://res.cloudinary.com/ddsfaaie0/image/upload/v1770540475/Inna_j9v3ma.jpg',
    messages: {
      el: "AMAZING! Είσαι στην κορυφή!",
      ro: "AMAZING! Ești în top!",
      en: "AMAZING! You're at the top!"
    }
  },
  {
    singer: 'Antonis Remos',
    imageUrl: 'https://res.cloudinary.com/ddsfaaie0/image/upload/v1770540475/Remos_fajood.jpg',
    messages: {
      el: "ΕΚΠΛΗΚΤΙΚΟ! Όλα τελειώσαν, το βρήκες!",
      ro: "UIMITOR! Totul s-a terminat, ai ghicit!",
      en: "AMAZING! It's all over, you got it!"
    }
  },
  {
    singer: 'Sakis Rouvas',
    imageUrl: 'https://res.cloudinary.com/ddsfaaie0/image/upload/v1770540475/Sakis_Rouvas_h8rtrk.jpg',
    messages: {
      el: "ΚΑΛΥΤΕΡΑ ΔΕΝ ΓΙΝΕΤΑΙ! Είσαι αστέρι!",
      ro: "MAI BINE NU SE POATE! Ești o stea!",
      en: "COULDN'T BE BETTER! You're a star!"
    }
  },
  {
    singer: 'Despoina Vandi',
    imageUrl: 'https://res.cloudinary.com/ddsfaaie0/image/upload/v1770540474/Vandi_esgrzb.jpg',
    messages: {
      el: "ΑΥΤΟ ΕΙΝΑΙ! Το βρήκες!",
      ro: "ASTA ESTE! Ai ghicit!",
      en: "THIS IS IT! You got it!"
    }
  },
  {
    singer: 'Akylas',
    imageUrl: 'https://res.cloudinary.com/ddsfaaie0/image/upload/v1770543308/Akylas_lzihya.jpg',
    messages: {
      el: "ΜΕΓΑΛΕΙΟ! Είσαι ο Akylas των Quiz!",
      ro: "MĂREȚIE! Ești Akylas-ul quiz-urilor!",
      en: "GRANDEUR! You are the Akylas of Quizzes!"
    }
  }
];

export const WRONG_REACTIONS: Reaction[] = [
  {
    singer: 'Sakis Rouvas',
    imageUrl: 'https://res.cloudinary.com/ddsfaaie0/image/upload/v1770540475/Sakis_Rouvas_h8rtrk.jpg',
    messages: {
      el: "Ήθελες... αλλά χάθηκε το σήμα!",
      ro: "Ai vrut... dar semnalul s-a pierdut!",
      en: "You wanted to... but the signal was lost!"
    }
  },
  {
    singer: 'Despoina Vandi',
    imageUrl: 'https://res.cloudinary.com/ddsfaaie0/image/upload/v1770540474/Vandi_esgrzb.jpg',
    messages: {
      el: "ΔΥΣΤΥΧΩΣ... δεν είναι αυτό!",
      ro: "DIN PĂCATE... nu este asta!",
      en: "UNFORTUNATELY... that's not it!"
    }
  },
  {
    singer: 'Antonis Remos',
    imageUrl: 'https://res.cloudinary.com/ddsfaaie0/image/upload/v1770540475/Remos_fajood.jpg',
    messages: {
      el: "ΔΕΝ ΓΙΝΕΤΑΙ... να το έχασες αυτό!",
      ro: "NU SE POATE... să fi pierdut asta!",
      en: "NO WAY... you missed that!"
    }
  },
  
  {
    singer: 'Akylas',
    imageUrl: 'https://res.cloudinary.com/ddsfaaie0/image/upload/v1770543308/Akylas_lzihya.jpg',
    messages: {
      el: "Δεν πειράζει... η νύχτα είναι ακόμα νέα!",
      ro: "Nu contează... noaptea e încă tânără!",
      en: "No worries... the night is still young!"
    }
  }
];

export const FINAL_REACTIONS: Reaction[] = [
  {
    singer: 'Anna Vissi',
    imageUrl: 'https://res.cloudinary.com/ddsfaaie0/image/upload/v1770540474/Anna_Vissi_r8fi3l.jpg',
    messages: {
      el: "Είσαι ο απόλυτος Vodafone Manager!",
      ro: "Ești managerul absolut Vodafone!",
      en: "You are the ultimate Vodafone Manager!"
    }
  }
];

export const VODAFONE_CONTENT_SNIPPETS = `
- Mobile plans include Giga Unlimited Ultra with truly unlimited data, minutes, and SMS.
- Vodafone Fiber offers speeds up to 1Gbps with guaranteed stability.
- Vodafone TV provides Disney+, HBO, and Warner Bros content exclusively.
- Business solutions include OneNet for integrated communications.
- Current offers: 50% discount on 2nd mobile line for existing customers.
- Devices: iPhone 15 Pro available with 24 interest-free installments.
`;
