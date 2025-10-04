console.log("Starting the server...");
const mongodb=require("mongodb");
const cors=require("cors");
const express=require("express");
const mongoClient=require("mongodb").MongoClient;

const app=express();
app.use(cors());
app.use(express.urlencoded({extended:true}));
app.use(express.json());

// this API is to get categories from DB : http://127.0.0.1:5656/get-categories
app.get("/get-categories",(req,res)=>{
    mongoClient.connect("mongodb://127.0.0.1:27017")
    .then(clientobj=>{
        let database=clientobj.db("Vedeo_Project");
        database.collection("tblcateories").find({}).toArray()
        .then(document=>{
            res.send(document);
            res.end();
        });
    
        
        
    })
    .catch(err=>{
        console.log("Error to Connect database ")
    })
});

//this API is to get Client user Details from DB  : http://127.0.0.1:5656/get-users
app.get("/get-users",(req,res)=>{
    mongoClient.connect("mongodb://127.0.0.1:27017")
    .then(clientobj=>{
        let database=clientobj.db("Vedeo_Project");
        database.collection("tbluser").find({}).toArray()
        .then(document=>{
            res.send(document);
            res.end();
        });
    
        
        
    })
    .catch(err=>{
        console.log("Error to Connect database ")
    })
});

//this API is to get Admin USer details from DB  : http://127.0.0.1:5656/get-admin
app.get("/get-admin",(req,res)=>{
    mongoClient.connect("mongodb://127.0.0.1:27017")
    .then(clientobj=>{
        let database=clientobj.db("Vedeo_Project");
        database.collection("tbladmin").find({}).toArray()
        .then(document=>{
            res.send(document);
            res.end();
        });
    

        
        
    })
    .catch(err=>{
        console.log("Error to Connect database "+ err)
    })
});

//this API is use to get All vedeos : http://127.0.0.1:5656/get-vedeos
app.get("/get-vedeos",(req,res)=>{
    mongoClient.connect("mongodb://127.0.0.1:27017")
    .then(clientobj=>{
        let database=clientobj.db("Vedeo_Project");
        database.collection("tblvedeos").find({}).toArray()
        .then(document=>{
            res.send(document);
            res.end();
        });
    
        
        
    })
    .catch(err=>{
        console.log("Error to Connect database ")
    })
});
//this API will will  get vedeos by category id  : http://127.0.0.1:5656/get-videobycatid/1
app.get("/get-videobycatid/:id",(req,res)=>{
    let catid=parseInt(req.params.id)
    mongoClient.connect("mongodb://127.0.0.1:27017")
    .then(clientobj=>{
        let database=clientobj.db("Vedeo_Project");
        database.collection("tblvedeos").find({category_id:catid}).toArray()
        .then(document=>{
            res.send(document);
            res.end();
        });
    })
    .catch(err=>{
        console.log("Error to Connect database ")
    })
});
//this API will will  get vedeos by vedeo id  : http://127.0.0.1:5656/get-videobyvidid/2

app.get("/get-videobyvidid/:vid",(req,res)=>{
    let vidid=parseInt(req.params.vid)
    mongoClient.connect("mongodb://127.0.0.1:27017")
    .then(clientobj=>{
        let database=clientobj.db("Vedeo_Project");
        database.collection("tblvedeos").find({vedeo_id:vidid}).toArray()
        .then(document=>{
            res.send(document);
           res.end();
        });
    })
    .catch(err=>{
        console.log("Error to Connect database ")
    })
});

// This API will create new User : http://127.0.0.1:5656/register-user
app.post("/register-user",(req,res)=>{
    let user={
        user_id:req.body.user_id,
        user_name:req.body.user_name,
        password:req.body.password,
        mobile:req.body.mobile
    };
    mongoClient.connect("mongodb://127.0.0.1:27017")
    .then(clientobj=>{
        let database = clientobj.db("Vedeo_Project");
        database.collection("tbluser").insertOne(user).then(()=>{
            console.log(" ✅  User Created succcessfully ....")
            res.end();
        })
    })
})
// This API will post new vedeo for admin User : http://127.0.0.1:5656/add-video
app.post("/add-video",(req,res)=>{
    let vedeo={
        vedeo_id:req.body.vedeo_id,
        title:req.body.title,
        description:req.body.description,
        like:req.body.like,
        url:req.body.url,
        category_id:req.body.category_id
    };
    mongoClient.connect("mongodb://127.0.0.1:27017")
    .then(clientobj=>{
        let database = clientobj.db("Vedeo_Project");
        database.collection("tblvedeos").insertOne(vedeo).then(()=>{
            console.log(" ✅  vedeo added succcessfully ....")
            res.end();
        })
    })
})

// This API will delete an vedeo Based on Vedeo id  : http://127.0.0.1:5656/delete-video/2
app.delete("/delete-video/:vedeoid",(req,res)=>{
    let vedid= parseInt(req.params.vedeoid);
    mongoClient.connect("mongodb://127.0.0.1:27017")
    .then(clientobj=>{
        let database = clientobj.db("Vedeo_Project");
        database.collection("tblvedeos").deleteOne({vedeo_id:vedid}).then(()=>{
            res.send("Video deleted successfully.");
            res.end();
        })
    })
    .catch(err=>{
        console.log("Error while deleting the vedeo "+err)
    })
})
// This API will Edit  an vedeo Based on Vedeo id  : http://127.0.0.1:5656/edit-video/2
app.put("/edit-video/:id", (req, res)=>{

     var id  = parseInt(req.params.id);

     var video = {
        vedeo_id : parseInt(req.body.vedeo_id),
        title: req.body.title,
        description:req.body.description,
        like : parseInt(req.body.like),
        views : parseInt(req.body.views),
        url: req.body.url,
        category_id: parseInt(req.body.category_id)
     }

       mongoClient.connect("mongodb://127.0.0.1:27017").then(clientObj=>{

            var database = clientObj.db("Vedeo_Project");

            database.collection("tblvedeos").updateOne({vedeo_id:id},{$set:video}).then(()=>{
                   console.log('Video Updated..');
                   res.end();
            })

      })
})



app.listen(5656, () => {
    console.log("✅ Server started at http://127.0.0.1:5656");
}).on('error', (err) => {
    console.error(" Failed to start server:", err);
});