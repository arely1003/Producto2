const soap = require('soap');

const url =
'https://www.dataaccess.com/webservicesserver/NumberConversion.wso?WSDL';

soap.createClient(url, (err, client) => {

    client.NumberToWords(
        { ubiNum: 2005 },
        (err, result) => {

            console.log(
                result.NumberToWordsResult
            );

        }
    );

});