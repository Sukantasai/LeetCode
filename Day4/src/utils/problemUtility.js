const axios = require('axios');

const getLanguageById = (lang) => {
    const language = {
        "c++" : 54,
        "python" : 71,
        "java" : 62,
        "javascript" : 63
    }
    return language[lang.toLowerCase()];
}

const submitBatch = async (submissions) => {


const options = {
  method: 'POST',
  url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
  params: {
    base64_encoded: 'true'
  },
  headers: {
    'x-rapidapi-key': 'a7f5d936f3msh08b8956946c314dp1634c7jsnc77ffd0f0c0f',
    'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    submissions: submissions
  }
};

async function fetchData() {
	try {
		const response = await axios.request(options);
		return response.data;
	} catch (error) {
		console.error(error);
	}
}

return await fetchData();


}

module.exports = {getLanguageById, submitBatch} ;