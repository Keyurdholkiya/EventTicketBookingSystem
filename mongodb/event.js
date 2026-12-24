
import mongoose from 'mongoose';

const { Schema } = mongoose;

const eventSchema = new Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    }, 

    date: {
        type: Date,
        required: true
    },

    time: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true,
        trim: true
    },

    seats: {
        type: Number,
        required: true,
        min: 1
    },

    ticketPrice: {
        type: Number,
        required: true,
        min: 0
    },

    bookedSeats: {
        type: Number,
        default: 0,
        min: 0
    }

}, { timestamps: true });

export const eventmodel = mongoose.model('event', eventSchema);
