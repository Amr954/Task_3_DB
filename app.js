

/*  TASK 3   */

//  1- Connect the editor with mongodb

const { MongoClient, ObjectId } = require("mongodb")


const url = "mongodb://localhost:27017"

const client = new MongoClient(url)

const DBName = "Task_3"

async function addUser() {
    try {
        await client.connect()
        console.log("Done! connected to DB successfully!!");

        const db = client.db(DBName)

        const users = db.collection("users")

        await addUser1(users)

        //----------------------------------------------

        await addUser2(users)

        //----------------------------------------------

        await addManyUsers(users)

        //----------------------------------------------

        await findUsers(users)

        //----------------------------------------------

        await sameAge(users)

        //----------------------------------------------

        await findOneUser(users, "69b94ab1f46979a224b46690")

        //----------------------------------------------

        await countUsers(users)

        //----------------------------------------------

        await updateUserData(users, "69b94feb48fda1c1cbd48d00")

        //----------------------------------------------

        await updateManyUsers(users)

        //----------------------------------------------

        await DeleteUser(users, "69b94fd5d3bfae94b6a141d4")

        //----------------------------------------------

        await deleteManyUsers(users)

    }
    catch (err) {
        console.log(err);
    }
}

addUser()

//----------------------------------------------

async function addUser1(users) {
    const result = await users.insertOne({
        name: "Amr",
        age: 20,
        city: "Giza"
    })
    console.log("Inserted document Id :", result.insertedId);
}

//----------------------------------------------

async function addUser2(users) {
    const result = await users.insertOne({
        name: "Reda",
        age: 58,
        city: "Banha"
    })
    console.log("Inserted document Id :", result.insertedId);
}

//----------------------------------------------

async function addManyUsers(users) {
    const result = await users.insertMany([
        {
            name: "Bakr",
            age: 27,
            city: "Giza"
        },

        {
            name: "Mostafa",
            age: 27,
            city: "Giza"
        },

        {
            name: "Essam",
            age: 27,
            city: "Giza"
        },

        {
            name: "Marwan",
            age: 27,
            city: "Giza"
        },

        {
            name: "Aya",
            age: 27,
            city: "cairo"
        },

        {
            name: "Omar",
            age: 21,
            city: "Giza"
        },

        {
            name: "Fares",
            age: 25,
            city: "Giza"
        },

        {
            name: "Ali",
            age: 25,
            city: "Mansoura"
        },

        {
            name: "Mona",
            age: 26,
            city: "Giza"
        },

        {
            name: "Salah",
            age: 28,
            city: "Giza"
        },

        {
            name: "Mahmoud",
            age: 15,
            city: "Giza"
        },
    ])

    console.log("Inserted document count :", result.insertedCount);
}


//----------------------------------------------

async function findUsers(users) {
    const result = await users.find({ age: 27 }).toArray()
    console.log("Found users :", result);
}


//----------------------------------------------

async function sameAge(users) {
    const result = await users.find({ age: 27 }).limit(3).toArray()
    console.log("Limited users :", result);
}


//----------------------------------------------

async function findOneUser(users, id) {
    const userData = await users.findOne({ _id: new ObjectId(id) })

    if (userData) {
        console.log("found user :", userData);

    } else {
        console.log("user not found");
    }
}


//----------------------------------------------

async function countUsers(users) {
    const countNo = await users.countDocuments({ age: 27 })

    console.log("Users with the same age :", countNo);
}


//----------------------------------------------

async function updateUserData(users, id) {
    const result = await users.updateOne(
        { _id: new ObjectId(id) },
        {
            $set: { name: "Menna" },
            $inc: { age: 24 }
        }
    )

    console.log("Modified :", result.modifiedCount);
}


//----------------------------------------------


async function updateManyUsers(users) {
    const result = await users.updateMany(
        {},
        {
            $inc: { age: 5 }
        }
    )

    console.log("Modified documents :", result.modifiedCount);
}


//----------------------------------------------

async function DeleteUser(users, id) {
    const deletedOne = await users.deleteOne({ _id: new ObjectId(id) })

    console.log("Deleted documents :", deletedOne.deletedCount);
}

//----------------------------------------------

async function deleteManyUsers(users) {
    const result = await users.deleteMany({
        age: 25
    })

    console.log("Deleted documents :", result.deletedCount);
}


