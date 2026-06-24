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
            opttxt: ">50",
            nextqID: 2
            }
         ]
     },
     {
        qID: "Q01",  //2
        qtext: "Προτιμάτε να πηγαίνετε διακοπές μόνος ή με παρέα;",
        required: "TRUE",
        type: "question",
        options: [
            {
            optID: "Q01A1",
            opttxt: "Μόνος",
            nextqID: 4
            },
            {
            optID: "Q01A2",
            opttxt:"Με παρέα",
            nextqID: 3
            }
        ]
    },
    {
        qID: "Q02",  //3
        qtext:"Με πόσα άτομα ταξιδεύετε συνήθως;",
        required: "FALSE",
        type: "question",
        options: [
        {
        optID: "Q02A1",
        opttxt:"2",
        nextqID: 4
        },
        {
        optID: "Q02A2",
        opttxt:"3-5",
        nextqID: 4
        },
        {
        optID: "Q02A3",
        opttxt:">5",
        nextqID: 4
        }
        ]
    },
    {
        qID: "Q03",  //4
        qtext:"Ποιος είναι ο προορισμός προτίμησής σας;",
        required: "TRUE",
        type: "question",
        options: [
        {
            optID: "Q03A1",
            opttxt:"Βουνό",
            nextqID: 6
            },
            {
            optID: "Q03A2",
            opttxt:"Θάλασσα ",
            nextqID: 7
            },
            {
            optID: "Q03A3",
            opttxt:"Άλλο",
            nextqID: 5
            }
        ]
    },
    {
        qID: "Q04",   //5
        qtext:"Παρακαλώ αναφέρετε τον προορισμό προτίμησής σας;",
        required: "TRUE",
        type: "question",
        options: [
            {
            optID: "Q04A1",
            opttxt:"<open string>",
            nextqID: 9
            }
        ]
    },
    {
        qID: "Q05",  //6
        qtext: "Σας αρέσει η ορειβασία;",
        required: "TRUE",
        type: "question",
        options: [
            {
            optID: "Q05A1",
            opttxt: "Ναι",
            nextqID: 9
            },
            {
            optID: "Q05A2",
            opttxt: "Οχι",
            nextqID: 9
            }
        ]
    },
    {
        qID: "Q06", //7
        qtext: "Σας αρέσουν τα θαλάσσια σπορ;",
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
            nextqID: 9
            }
        ]
    },
    {
        qID: "Q07",  //8
        qtext: "Ποιο από τα επόμενα σας αρέσει περισσότερο;",
        required: "TRUE",
        type: "question",
        options: [
            {
            optID: "Q07A1",
            opttxt: "Κολύμπι",
            nextqID: 9
            },
            {
            optID: "Q07A2",
            opttxt: "Canoe Kayak",
            nextqID: 9
            },
            {
            optID: "Q07A3",
            opttxt: "Κατάδυση",
            nextqID: 9
            }
        ]
    },
    {
        qID: "Q08",  //9
        qtext: "Έχετε κάποια εξοχική κατοικία;",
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
        qtext: "Κάθε πόσο την επισκέπτεστε;",
        required: "TRUE",
        type: "question",
        options: [
            {
            optID: "Q09A1",
            opttxt: "Καθόλου",
            nextqID: null
            },
            {
            optID: "Q09A2",
            opttxt: "Σπάνια",
            nextqID: null
            },
            {
            optID: "Q09A3",
            opttxt: "Συχνά",
            nextqID: null
            }
        ]
    }
]