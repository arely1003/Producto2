const soap = require('soap');
const translate = require('google-translate-api-x');

const url =
'https://www.dataaccess.com/webservicesserver/NumberConversion.wso?WSDL';

soap.createClient(url, (err, client) => {

    if (err) {
        console.log(err);
        return;
    }

    client.NumberToWords(
        { ubiNum: 2005 },
        async (err, result) => {

            if (err) {
                console.log(err);
                return;
            }

            const texto =
                result.NumberToWordsResult;

            const res =
                await translate(texto, {
                    to: 'es'
                });

            console.log(res.text);
        }
    );
});