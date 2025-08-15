import mongoose from 'mongoose';

async function conn(url: string): Promise<void> {
    await mongoose.connect(url)
        .then(() => console.log("Connected to MongoDB!"))
        .catch((error) => console.log(error));
};

export { conn };