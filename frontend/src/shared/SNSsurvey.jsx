export const questionnaire = [
    {  
        qID : "P00", //0
        qtext: "Ποιο είναι το mail σας;",
        required: "FALSE",
        type: "profile",
        options: [
            {
            optID: "P00TXT",
            opttxt: "<open string>",
            nextqID: 1
            }
        ]
    },
    {
        qID : "P01",  //1
        qtext: "Ποια είναι η ηλικία σας;",
        required: "TRUE",
        type: "profile",
        options: [
            {
            optID: "P01A1",
            opttxt: "<30",
            nextqID: 2
            },
            {
            optID: "P01A2",
            opttxt: "30-50",
            nextqID: 2
            },
            {
            optID: "P01A3",
            opttxt: "50-70",
            nextqID: 2
            },
            {
            optID: "P01A4",
            opttxt: ">70",
            nextqID: 2
            }
        ]
     },
     {
        qID: "Q01",  //2
        qtext: "Πόσο συχνά χρησιμοποιήτε τα social media;",
        required: "TRUE",
        type: "question",
        options: [
            {
            optID: "Q01A1",
            opttxt: "Σπάνια",
            nextqID: 3
            },
            {
            optID: "Q01A2",
            opttxt:"Κάθε μέρα",
            nextqID: 3
            },
            {
            optID: "Q01A3",
            opttxt:"Πολλές φορές τη μέρα",
            nextqID: 3
            }
        ]
    },
    {
        qID: "Q02",  //3
        qtext:"Χρησιμοποιήτε τα social media ως κύριο μέσο επικοινωνίας;",
        required: "TRUE",
        type: "question",
        options: [
        {
        optID: "Q02A1",
        opttxt:"Ναι",
        nextqID: 4
        },
        {
        optID: "Q02A2",
        opttxt:"Οχι",
        nextqID: 5
        }
        ]
    },
    {
        qID: "Q03",  //4
        qtext:"Ποιά είναι η αγαπημένη σας εφαρμογή από τις παρακάτω;",
        required: "TRUE",
        type: "question",
        options: [
        {
            optID: "Q03A1",
            opttxt:"Messenger",
            nextqID: 5
            },
            {
            optID: "Q03A2",
            opttxt:"Instagram",
            nextqID: 5
            },
            {
            optID: "Q03A3",
            opttxt:"Discord",
            nextqID: 5
            }
        ]
    },
    {
        qID: "Q04",   //5
        qtext:"Περνάτε περισσότερες ώρες στο Youtube, παρά βλέποντας τηλεόραση;",
        required: "TRUE",
        type: "question",
        options: [
            {
            optID: "Q04A1",
            opttxt:"Ναι",
            nextqID: 6
            },
            {
            optID: "Q04A2",
            opttxt: "Οχι",
            nextqID: 7
            }
        ]
    },
    {
        qID: "Q05",  //6
        qtext: "Έχετε youtube premium;",
        required: "TRUE",
        type: "question",
        options: [
            {
            optID: "Q05A1",
            opttxt: "Ναι",
            nextqID: 7
            },
            {
            optID: "Q05A2",
            opttxt: "Όχι",
            nextqID: 7
            },
        ]
    },
    {
        qID: "Q06", //7
        qtext: "Πιστεύετε πως τα social media μπορούν να είναι καλά ΜΜΕ;",
        required: "TRUE",
        type: "question",
        options: [
            {
            optID: "Q06A1",
            opttxt: "Ναι",
            nextqID: 8
            },
            {
            optID: "Q06A2",
            opttxt: "Οχι",
            nextqID: 8
            },
            {
            optID: "Q06A3",
            opttxt: "Κάποιες φορές",
            nextqID: 8
            }
        ]
    },
    {
        qID: "Q07",  //8
        qtext: "Ποιά είναι η γνώμη σας για το Metaverse;",
        required: "TRUE",
        type: "question",
        options: [
            {
            optID: "Q07A1",
            opttxt: "Θετική",
            nextqID: null
            },
            {
            optID: "Q07A2",
            opttxt: "Αρνητική",
            nextqID: null
            },
            {
            optID: "Q07A3",
            opttxt: "Δεν το έχω ακούσει/Δεν γνωρίζω",
            nextqID: null
            }
        ]
    }
]
