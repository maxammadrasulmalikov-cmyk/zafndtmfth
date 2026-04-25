export interface Person {
  name: string;
  birthYear: string;
  deathYear?: string;
  children?: Person[];
  gender?: 'male' | 'female';
  relation?: string;
}

export const malikovData: Person = {
  name: "MIRZABOYEV DEDAVOYXOJI",
  birthYear: "1877",
  deathYear: "1953",
  gender: 'male',
  relation: "KATTA BOBO",
  children: [
    {
      name: "DEDABAYEV ABDUVOHID",
      birthYear: "1924",
      deathYear: "2010",
      gender: 'male',
      relation: "BOBO",
      children: [
        {
          name: "DEDABAYEV MALIK",
          birthYear: "1959",
          gender: 'male',
          relation: "BOBO",
          children: [
            { 
              name: "DEDABAYEV FAXRIDDIN", 
              birthYear: "1981", 
              gender: 'male',
              relation: "AMAKI",
              children: [
                { name: "DEDABAYEV MUHAMMADYOR", birthYear: "2005", gender: 'male', relation: "AKA" },
                { name: "MALIKOV MUHAMMADROSUL", birthYear: "2008", gender: 'male', relation: "AKA" },
                { name: "MALIKOVA FOTIMA", gender: 'female', birthYear: "", relation: "SINGIL" }
              ]
            },
            { 
              name: "DEDABAYEV SHAROBIDDIN", 
              birthYear: "1983", 
              gender: 'male',
              relation: "AMAKI",
              children: [
                { name: "MALIKOVA MUBINA", gender: 'female', birthYear: "", relation: "OPA" },
                { name: "MALIKOV ABUBAKR", gender: 'male', birthYear: "", relation: "UKA" }
              ]
            },
            {
              name: "DEDABAYEV UTKIRBEK",
              birthYear: "1988",
              gender: 'male',
              relation: "OTA",
              children: [
                { name: "MALIKOV ZAKARIYO", birthYear: "2013", gender: 'male', relation: "O'ZI" },
                { name: "MALIKOVA OYSHA", gender: 'female', birthYear: "", relation: "SINGIL" }
              ]
            },
            { name: "DEDABAYEV ABDULAZIZ", birthYear: "1993", gender: 'male', relation: "AMAKI" },
            { name: "DEDABAYEV ERKINJON", birthYear: "1996", gender: 'male', relation: "AMAKI" }
          ]
        },
        { name: "DEDABAYEV G'ANIXON", birthYear: "1961", gender: 'male', relation: "AMAKI BOBO" },
        { name: "DEDABAYEV BOTIRJON", birthYear: "1965", gender: 'male', relation: "AMAKI BOBO" },
        { name: "DEDABAYEVA RA'NO", birthYear: "1968", gender: 'female', relation: "AMMA" },
        { name: "DEDABAYEV HUSANBOY", birthYear: "1971", gender: 'male', relation: "AMAKI" },
        { name: "DEDABAYEVA ASILA", birthYear: "1975", gender: 'female', relation: "AMMA" }
      ]
    },
    { name: "DEDABAYEV XAFISXON", birthYear: "1929", deathYear: "2000", gender: 'male', relation: "AMAKI BOBO" },
    { name: "DEDABAYEV BOSITXON", birthYear: "1938", deathYear: "2023", gender: 'male', relation: "AMAKI BOBO" }
  ]
};

export const boltabayevData: Person = {
  name: "YO'LDOSHVOY",
  birthYear: "",
  gender: 'male',
  relation: "KATTA BOBO",
  children: [
    {
      name: "YO'LDASHEV BOLTABOY",
      birthYear: "",
      gender: 'male',
      relation: "BOBO",
      children: [
        {
          name: "BOLTABAYEV TOJIBOY",
          birthYear: "1910",
          deathYear: "1978",
          gender: 'male',
          relation: "BOBO",
          children: [
            { name: "BOLTABAYEV ABDURASHID", birthYear: "1952", gender: 'male', relation: "AMAKI" },
            { name: "TOJIBAYEVA MAVLUDA", birthYear: "1947", gender: 'female', relation: "OPA" },
            { name: "BOLTABAYEVA MAXBUBA", birthYear: "1969", gender: 'female', relation: "SINGIL" },
            {
              name: "BOLTABAYEV ABDUMAJID",
              birthYear: "1964",
              gender: 'male',
              relation: "BOBO",
              children: [
                {
                  name: "BOLTABAYEVA ROKIYA",
                  birthYear: "1986",
                  gender: 'female',
                  relation: "ONA",
                  children: [
                    { name: "DEDABAYEV MUHAMMADYOR", birthYear: "2005", gender: 'male', relation: "AKA" },
                    { name: "MALIKOV MUHAMMADROSUL", birthYear: "2008", gender: 'male', relation: "AKA" },
                    { name: "MALIKOVA FOTIMA", birthYear: "", gender: 'female', relation: "SINGIL" }
                  ]
                },
                { name: "BOLTABAYEVA MUNOJAT", birthYear: "1988", gender: 'female', relation: "XOLA" },
                { name: "BOLTABAYEVA MUQADDAS", birthYear: "1993", gender: 'female', relation: "XOLA" },
                { name: "BOLTABAYEVA MADINA", birthYear: "2000", gender: 'female', relation: "XOLA" }
              ]
            }
          ]
        },
        {
          name: "BOLTABAYEVA TURSUNXON",
          birthYear: "",
          gender: 'female',
          relation: "MOMO"
        }
      ]
    }
  ]
};

export const familyData = malikovData; // Backward compatibility
