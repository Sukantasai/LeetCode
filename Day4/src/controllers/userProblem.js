const {getLanguageById, submitBatch} = require('../utils/problemUtility');

const createProblem = async (req, res) => {
  // Logic to create a problem
  const { title, description,difficulty, visibleTestCases, hiddenTestCases, startCode, referenceSolution, problemCreator } = req.body;
}
    try {
        for(const {language, completeCode} of referenceSolution){

        // source code
        // language_id
        // stdin:
        // expected_output
        const languageId =getLanguageById(language);

        // creating batch submissions
        const submssions = visibleTestCases.map( (input,output) => ({
         source_code: completeCode,
          language_id: languageId,
          stdin: input,
          expected_output: output 
        }));

        const submitResult = await submitBatch(submssions);

        }
    } catch (error) {
        
    }