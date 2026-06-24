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
    qtext: "Ποιο είναι το αγαπημένο σας χρώμα;",
    required: "TRUE",
    type: "question",
    options: [
        {
        optID: "Q01A1",
        opttxt: "Πράσινο",
        nextqID: 3
        },
        {
        optID: "Q01A2",
        opttxt:"Κόκκινο",
        nextqID: 3
        },
        {
        optID: "Q01A3",
        opttxt:"Κίτρινο",
        nextqID: 3
        }
    ]
},
{
    qID: "Q02",  //3
    qtext:"Ασχολείστε με το ποδόσφαιρο;",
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
    qtext:"Τι ομάδα είστε;",
    required: "FALSE",
    type: "question",
    options: [
    {
        optID: "Q03A1",
        opttxt:"Παναθηναϊκός",
        nextqID: 5
        },
        {
        optID: "Q03A2",
        opttxt:"Ολυμπιακός ",
        nextqID: 5
        },
        {
        optID: "Q03A3",
        opttxt:"ΑΕΚ",
        nextqID: 5
        }
    ]
},
{
    qID: "Q04",   //5
    qtext:"Έχετε ζήσει σε νησί;",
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
    qtext: "Ποια η σχέση σας με το θαλάσσιο σκι;",
    required: "TRUE",
    type: "question",
    options: [
        {
        optID: "Q05A1",
        opttxt: "Καμία",
        nextqID: 7
        },
        {
        optID: "Q05A2",
        opttxt: "Μικρή",
        nextqID: 7
        },
        {
        optID: "Q05A3",
        opttxt: "Μεγάλη",
        nextqID: 7
        }
    ]
},
{
    qID: "Q06", //7
    qtext: "Είστε χειμερινός κολυμβητής",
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
        }
    ]
},
{
    qID: "Q07",  //8
    qtext: "Κάνετε χειμερινό σκι;",
    required: "TRUE",
    type: "question",
    options: [
        {
        optID: "Q07A1",
        opttxt: "Σπάνια - καθόλου",
        nextqID: 9
        },
        {
        optID: "Q07A2",
        opttxt: "Περιστασιακά",
        nextqID: 9
        },
        {
        optID: "Q07A3",
        opttxt: "Τακτικά",
        nextqID: 9
        }
    ]
},
{
    qID: "Q08",  //9
    qtext: "Συμφωνείτε να αλλάζει η ώρα κάθε χρόνο;",
    required: "TRUE",
    type: "question",
    options: [
        {
        optID: "Q08A1",
        opttxt: "Ναι",
        nextqID: 10
        },
        {
        optID: "Q08A2",
        opttxt: "Οχι",
        nextqID: null
        }
    ]
},
{
    qID: "Q09",  //10
    qtext: "Προτιμάτε τη θερινή ή την χειμερινή ώρα;",
    required: "TRUE",
    type: "question",
    options: [
        {
        optID: "Q09A1",
        opttxt: "Θερινή",
        nextqID: null
        },
        {
        optID: "Q09A2",
        opttxt: "Χειμερινή",
        nextqID: null
        }
    ]
}
]