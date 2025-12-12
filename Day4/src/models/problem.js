const mongoose = require('mongoose');
const { init } = require('./user');
const {Schema} = mongoose;

const problemSchema = new Schema({
    title:{
        type:String,
        required:true,
        unique:true
    },
    description:{
        type:String,
        required:true
    },
    difficulty:{
        type:String,
        enum:['easy', 'medium', 'hard'],
        required:true
    },
    tags:{
        type:String,
        required:true,
        enum:['arrays', 'strings', 'math', 'dynamic programming', 'graphs', 'trees', 'sorting', 'searching']
    },
    visibleTestCases:[
        {
            input:{
                type:String,
                required:true
            },
            output:{
                type:String,
                required:true  
            },
            explaniation:{
                type:String,
                required:true
            }
        }
    ],
    hiddenTestCases:[
        {
            input:{
                type:String,
                required:true
            },
            output:{
                type:String,
                required:true  
            }
        }
    ],
    startCode:[
        {
            language:{
                type:String,
                required:true
            },
            initialCode:{
                type:String,
                required:true
            }
        }
    ],
    referenceSolution:[
        {
            language:{
                type:String,
                required:true
            },
            completeCode:{
                type:String,
                required:true
            }
        }
    ],
    problemCreator:{
        type:Schema.Types.ObjectId,
        ref:'user',
        required:true
    }
})

const Problem = mongoose.model('problem', problemSchema);
module.exports = Problem;