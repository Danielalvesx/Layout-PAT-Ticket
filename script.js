// --- BANCO DE DADOS INICIAL (Extraído do arquivo .txt) ---
const companyData = {
    user: 'ALEXANDR',
    clientCode: '1795380004',
    companyName: 'OBRAS SOCIAS JERONIMO CA'
};

const deliveryUnit = {
    unitName: 'Unidade J. Candinho',
    addressType: 'R',
    address: '03',
    number: '00',
    complement: 'Q.12. A03',
    city: 'Brasília',
    neighborhood: 'Sobradinho',
    zipCode: '73010',
    state: 'DF',
    contactPerson: 'Alexandre Magno',
    zipCodeComplement: '120'
};

const employeeDatabase = [
    { chapa: '000000011309', depto: '001.010.001.003', birthDate: '29102007', unitName: 'Unidade J. Candinho', name: 'JAMES CORDEIRO DA SILVA', cpf: '07568145107' },
    { chapa: '000000011310', depto: '001.010.001.003', birthDate: '24032006', unitName: 'Unidade J. Candinho', name: 'LORRANE GOMES ALVES', cpf: '08792969178' },
    { chapa: '000000011313', depto: '001.010.001.003', birthDate: '29102007', unitName: 'Unidade J. Candinho', name: 'SARAH STEFANY CORDEIRO DA SILV', cpf: '07568125181' },
    { chapa: '000000011315', depto: '001.010.001.003', birthDate: '22092007', unitName: 'Unidade J. Candinho', name: 'DAVI DALCIANO NUNES DA SILVA', cpf: '09076745188' },
    { chapa: '000000011316', depto: '001.010.001.003', birthDate: '13092006', unitName: 'Unidade J. Candinho', name: 'IGOR MARCELINO DA SILVA BARBOS', cpf: '07673634180' },
    { chapa: '000000011317', depto: '001.010.001.003', birthDate: '02101993', unitName: 'Unidade J. Candinho', name: 'KAROLINE STEFANI ALVES DE SOUZ', cpf: '01903405173' },
    { chapa: '000000011319', depto: '001.010.001.003', birthDate: '03102007', unitName: 'Unidade J. Candinho', name: 'ITALO GABRIEL SANTIAGO SILVA', cpf: '07759603142' },
    { chapa: '000000011320', depto: '001.010.001.003', birthDate: '21102007', unitName: 'Unidade J. Candinho', name: 'MARIA EDUARDA SOUSA SILVA RODR', cpf: '07693712135' },
    { chapa: '000000011322', depto: '001.010.001.003', birthDate: '12022009', unitName: 'Unidade J. Candinho', name: 'JOAO VICTOR BATISTA ROCHA', cpf: '09020166107' },
    { chapa: '000000011324', depto: '001.010.001.003', birthDate: '20112006', unitName: 'Unidade J. Candinho', name: 'VITORIA CARDOSO DE OLIVEIRA', cpf: '07734655106' },
    { chapa: '000000011325', depto: '001.010.001.003', birthDate: '19072009', unitName: 'Unidade J. Candinho', name: 'ALICE AGATHA GONCALVES BARBOSA', cpf: '09413195129' },
    { chapa: '000000011326', depto: '001.010.001.003', birthDate: '02032008', unitName: 'Unidade J. Candinho', name: 'YASMIN MIUKY GOMES ALVES', cpf: '08190752138' },
    { chapa: '000000011327', depto: '001.010.001.003', birthDate: '14072008', unitName: 'Unidade J. Candinho', name: 'ANNA LARA ALVES DE JESUS', cpf: '09375574121' },
    { chapa: '000000011329', depto: '001.010.001.003', birthDate: '24042008', unitName: 'Unidade J. Candinho', name: 'CELISMAR THIAGO PEREIRA DA SIL', cpf: '10020149131' },
    { chapa: '000000011330', depto: '001.010.001.003', birthDate: '30102006', unitName: 'Unidade J. Candinho', name: 'GISELE RODRIGUES DOS SANTOS', cpf: '07926831107' },
    { chapa: '000000011335', depto: '001.010.001.003', birthDate: '10062006', unitName: 'Unidade J. Candinho', name: 'KAUAN MIGUEL RODRIGUES', cpf: '07727625116' },
    { chapa: '000000011336', depto: '001.010.001.003', birthDate: '13102005', unitName: 'Unidade J. Candinho', name: 'MARCOS VINICIUS SANTOS DE OLIV', cpf: '08175680180' },
    { chapa: '000000011337', depto: '001.010.001.003', birthDate: '16012007', unitName: 'Unidade J. Candinho', name: 'EMILY KAMILLY BATISTA RODRIGUE', cpf: '06977701170' },
    { chapa: '000000011338', depto: '001.010.001.003', birthDate: '01022009', unitName: 'Unidade J. Candinho', name: 'ISABELI COSTA FERREIRA', cpf: '07672027166' },
    { chapa: '000000011339', depto: '001.010.001.003', birthDate: '30032009', unitName: 'Unidade J. Candinho', name: 'LARISSA CRISTINY PEREIRA DOS S', cpf: '08846542142' },
    { chapa: '000000011342', depto: '001.010.001.003', birthDate: '03022009', unitName: 'Unidade J. Candinho', name: 'SARAH VIANA AGUIAR', cpf: '09584465120' },
    { chapa: '000000011343', depto: '001.010.001.003', birthDate: '22092008', unitName: 'Unidade J. Candinho', name: 'GUSTAVO DO NASCIMENTO CARDOSO', cpf: '04494713147' },
    { chapa: '000000011345', depto: '001.010.001.003', birthDate: '24022009', unitName: 'Unidade J. Candinho', name: 'MARCUS VINICIUS DOS SANTOS CAR', cpf: '11920374132' },
    { chapa: '000000011348', depto: '001.010.001.003', birthDate: '18112006', unitName: 'Unidade J. Candinho', name: 'KAUANN PATRYCK SILVA SANTOS', cpf: '06933497194' },
    { chapa: '000000011349', depto: '001.010.001.003', birthDate: '01062006', unitName: 'Unidade J. Candinho', name: 'MARIA GABRIELA SOUSA GUIMARAES', cpf: '09045644100' },
    { chapa: '000000011350', depto: '001.010.001.003', birthDate: '11022009', unitName: 'Unidade J. Candinho', name: 'IZABELA SOUZA RODRIGUES', cpf: '08784975105' },
    { chapa: '000000011351', depto: '001.010.001.003', birthDate: '29032009', unitName: 'Unidade J. Candinho', name: 'LARA SOPHIA SOUZA PEREIRA', cpf: '09601826165' },
    { chapa: '000000011352', depto: '001.010.001.003', birthDate: '20032009', unitName: 'Unidade J. Candinho', name: 'JOAO PEDRO ALVES DE JESUS', cpf: '08502858106' },
    { chapa: '000000011353', depto: '001.010.001.003', birthDate: '16092007', unitName: 'Unidade J. Candinho', name: 'LETICIA CRISTINA ALVES RODRIGU', cpf: '08229369178' },
    { chapa: '000000011354', depto: '001.010.001.003', birthDate: '14122008', unitName: 'Unidade J. Candinho', name: 'MARIA ELISA BORGES COELHO', cpf: '07699367170' },
    { chapa: '000000011355', depto: '001.010.001.003', birthDate: '07032009', unitName: 'Unidade J. Candinho', name: 'PEDRO RENAN GOMES DE OLIVEIRA', cpf: '05890931180' },
    { chapa: '000000011356', depto: '001.010.001.003', birthDate: '23122008', unitName: 'Unidade J. Candinho', name: 'NATA NAVARRO GONCALVES DOS SAN', cpf: '09097512182' },
    { chapa: '000000011357', depto: '001.010.001.003', birthDate: '26022009', unitName: 'Unidade J. Candinho', name: 'REBECA TEIXEIRA OLIVEIRA', cpf: '06484823162' },
    { chapa: '000000011358', depto: '001.010.001.003', birthDate: '10012009', unitName: 'Unidade J. Candinho', name: 'PEDRO HENRIQUE FERREIRA LIMA', cpf: '09364538188' },
    { chapa: '000000011359', depto: '001.010.001.003', birthDate: '14022009', unitName: 'Unidade J. Candinho', name: 'WASHINGTON GUSTAVO MOTA PINTO', cpf: '09891282104' },
    { chapa: '000000011360', depto: '001.010.001.003', birthDate: '16082007', unitName: 'Unidade J. Candinho', name: 'BRUNO RODRIGUES NEVES TEIXEIRA', cpf: '07660638106' },
    { chapa: '000000011361', depto: '001.010.001.003', birthDate: '08112008', unitName: 'Unidade J. Candinho', name: 'YASMIM LEITE DO NASCIMENTO', cpf: '71003633145' },
    { chapa: '000000011362', depto: '001.010.001.003', birthDate: '01042009', unitName: 'Unidade J. Candinho', name: 'GEOVANNA MEIRELES MENDONCA', cpf: '08080411182' },
    { chapa: '000000011364', depto: '001.010.001.003', birthDate: '15042008', unitName: 'Unidade J. Candinho', name: 'JOAO VITOR MARINHO DINIZ', cpf: '04170666194' },
    { chapa: '000000011366', depto: '001.010.001.003', birthDate: '24112008', unitName: 'Unidade J. Candinho', name: 'BEATRIZ DE MATOS MOREIRA', cpf: '08289951175' },
    { chapa: '000000011367', depto: '001.010.001.003', birthDate: '24052005', unitName: 'Unidade J. Candinho', name: 'GABRIEL OLIVEIRA DE SOUSA', cpf: '03026454117' },
    { chapa: '000000011368', depto: '001.010.001.003', birthDate: '05062008', unitName: 'Unidade J. Candinho', name: 'GLENDA CRISTINA DA SILVA ARAUJ', cpf: '09319222169' },
    { chapa: '000000011370', depto: '001.010.001.003', birthDate: '28022009', unitName: 'Unidade J. Candinho', name: 'ANA BEATRIZ DA SILVA OLIVEIRA', cpf: '10537001131' },
    { chapa: '000000011371', depto: '001.010.001.003', birthDate: '23032009', unitName: 'Unidade J. Candinho', name: 'HELLEN MARTINA BARROS CLEMENTI', cpf: '11420317130' },
    { chapa: '000000011372', depto: '001.010.001.003', birthDate: '15122008', unitName: 'Unidade J. Candinho', name: 'INGREDDY FONSENCA DA SILVA', cpf: '08388889176' },
    { chapa: '000000011373', depto: '001.010.001.003', birthDate: '23032009', unitName: 'Unidade J. Candinho', name: 'MARIANA DE SA CARVALHO', cpf: '08935658146' },
    { chapa: '000000011374', depto: '001.010.001.003', birthDate: '21062006', unitName: 'Unidade J. Candinho', name: 'NICOLE DO LIVRAMENTO PEREIRA', cpf: '08032810137' },
    { chapa: '000000011375', depto: '001.010.001.003', birthDate: '20092007', unitName: 'Unidade J. Candinho', name: 'PAULO HENRIQUE RODRIGUES RAMOS', cpf: '05169904118' },
    { chapa: '000000011376', depto: '001.010.001.003', birthDate: '18022009', unitName: 'Unidade J. Candinho', name: 'JEAN EDUARDO DA SILVA SANTOS', cpf: '10085650161' },
    { chapa: '000000011377', depto: '001.010.001.003', birthDate: '24072008', unitName: 'Unidade J. Candinho', name: 'VITORIA ARAUJO DE OLIVEIRA LIM', cpf: '07085129174' },
    { chapa: '000000011378', depto: '001.010.001.003', birthDate: '04022009', unitName: 'Unidade J. Candinho', name: 'BIANCA PEREIRA FALCAO', cpf: '09286189192' },
    { chapa: '000000011379', depto: '001.010.001.003', birthDate: '13122008', unitName: 'Unidade J. Candinho', name: 'JOAO PAULO DE MEDEIROS PAES LA', cpf: '07452658124' },
    { chapa: '000000011380', depto: '001.010.001.003', birthDate: '28032006', unitName: 'Unidade J. Candinho', name: 'EMILLE RODRIGUES DA SILVA', cpf: '10612473171' },
    { chapa: '000000011381', depto: '001.010.001.003', birthDate: '07092008', unitName: 'Unidade J. Candinho', name: 'PEDRO IVO FERNANDES DE ALMEIDA', cpf: '09941719195' },
    { chapa: '000000011382', depto: '001.010.001.003', birthDate: '07052009', unitName: 'Unidade J. Candinho', name: 'MATHEUS FERREIRA DOURADO', cpf: '70982270135' },
    { chapa: '000000011383', depto: '001.010.001.003', birthDate: '17052009', unitName: 'Unidade J. Candinho', name: 'MARIA CRISTINA INACIO DE SOUZA', cpf: '09799279194' },
    { chapa: '000000011384', depto: '001.010.001.003', birthDate: '24072007', unitName: 'Unidade J. Candinho', name: 'HAMILTON LOPES ALVES', cpf: '08833469158' },
    { chapa: '000000011389', depto: '001.010.001.003', birthDate: '27062007', unitName: 'Unidade J. Candinho', name: 'JULIO CESAR DOS SANTOS BARRETO', cpf: '06837521110' },
    { chapa: '000000011390', depto: '001.010.001.003', birthDate: '24022009', unitName: 'Unidade J. Candinho', name: 'WALLAFY RIAN MACHADO SAO JOSE', cpf: '04802916167' },
    { chapa: '000000011392', depto: '001.010.001.003', birthDate: '07102007', unitName: 'Unidade J. Candinho', name: 'KEVILLY LOYANNE REZENDE ALVES', cpf: '16882101647' },
    { chapa: '000000011393', depto: '001.010.001.003', birthDate: '10122007', unitName: 'Unidade J. Candinho', name: 'AMANDA CARVALHO DE SOUZA', cpf: '10086369164' },
    { chapa: '000000011394', depto: '001.010.001.003', birthDate: '11012008', unitName: 'Unidade J. Candinho', name: 'ANA CLARA DA SILVA NASARO', cpf: '09362865122' },
    { chapa: '000000011395', depto: '001.010.001.003', birthDate: '23102008', unitName: 'Unidade J. Candinho', name: 'BIANCA DE JESUS VICTOR', cpf: '09052177139' },
    { chapa: '000000011397', depto: '001.010.001.003', birthDate: '21062008', unitName: 'Unidade J. Candinho', name: 'DAVI SALDANHA RIBEIRO', cpf: '08947993123' },
    { chapa: '000000011398', depto: '001.010.001.003', birthDate: '20032008', unitName: 'Unidade J. Candinho', name: 'DEYVISSON RUAN MOURA DE SOUZA', cpf: '09411048188' },
    { chapa: '000000011399', depto: '001.010.001.003', birthDate: '19102007', unitName: 'Unidade J. Candinho', name: 'GABRIELLA SILVA DA CONCEICAO', cpf: '09800449108' },
    { chapa: '000000011400', depto: '001.010.001.003', birthDate: '22102007', unitName: 'Unidade J. Candinho', name: 'EMILLY SANTANA DE SOUSA', cpf: '09370702113' },
    { chapa: '000000011403', depto: '001.010.001.003', birthDate: '14012007', unitName: 'Unidade J. Candinho', name: 'ERICK MATHEUS FERREIRA DA SILV', cpf: '08741589157' },
    { chapa: '000000011404', depto: '001.010.001.003', birthDate: '24082008', unitName: 'Unidade J. Candinho', name: 'KETLEYN VITORIA PEREIRA RODRIG', cpf: '09033928108' },
    { chapa: '000000011405', depto: '001.010.001.003', birthDate: '29032009', unitName: 'Unidade J. Candinho', name: 'HELLEN KARINE REZENDE ALVES', cpf: '16882152632' },
    { chapa: '000000011408', depto: '001.010.001.003', birthDate: '28102007', unitName: 'Unidade J. Candinho', name: 'MANUELA VICTORIA SILVA ALVES', cpf: '08410494167' },
    { chapa: '000000011409', depto: '001.010.001.003', birthDate: '22052008', unitName: 'Unidade J. Candinho', name: 'JOAO PEDRO SOUZA RIBEIRO', cpf: '06813800124' },
    { chapa: '000000011410', depto: '001.010.001.003', birthDate: '09062006', unitName: 'Unidade J. Candinho', name: 'ANA CAROLINA PEREIRA XAVIER', cpf: '08536935103' },
    { chapa: '000000011411', depto: '001.010.001.003', birthDate: '26012008', unitName: 'Unidade J. Candinho', name: 'ANA CAROLINA GARCIA ABREU', cpf: '04230227175' },
    { chapa: '000000011412', depto: '001.010.001.003', birthDate: '09112007', unitName: 'Unidade J. Candinho', name: 'ANA GIULIA LEAL DA SILVA', cpf: '07683846139' },
    { chapa: '000000011413', depto: '001.010.001.003', birthDate: '17012007', unitName: 'Unidade J. Candinho', name: 'MARYANA LIMA DOS SANTOS', cpf: '09162134124' },
    { chapa: '000000011414', depto: '001.010.001.003', birthDate: '02092008', unitName: 'Unidade J. Candinho', name: 'RAYLA REIS DOS SANTOS', cpf: '07124087112' },
    { chapa: '000000011415', depto: '001.010.001.003', birthDate: '28102007', unitName: 'Unidade J. Candinho', name: 'DAVID KAUA CASSIANO LACERDA', cpf: '13085544437' },
    { chapa: '000000011416', depto: '001.010.001.003', birthDate: '17102007', unitName: 'Unidade J. Candinho', name: 'EVELYN CAROLAYNE MORAES DE SEN', cpf: '05446568141' },
    { chapa: '000000011417', depto: '001.010.001.003', birthDate: '03062007', unitName: 'Unidade J. Candinho', name: 'VINICIUS DE SOUSA DIAS', cpf: '09016348166' },
    { chapa: '000000011418', depto: '001.010.001.003', birthDate: '30102008', unitName: 'Unidade J. Candinho', name: 'GEOVANNA DE SOUZA LIMA', cpf: '09460001157' },
    { chapa: '000000011419', depto: '001.010.001.003', birthDate: '20112005', unitName: 'Unidade J. Candinho', name: 'WEVERTON MAGALHAES DIAS CARDOS', cpf: '06302865158' },
    { chapa: '000000011420', depto: '001.010.001.003', birthDate: '21012008', unitName: 'Unidade J. Candinho', name: 'GUSTAVO DE ALMEIDA LIMA', cpf: '70674339169' },
    { chapa: '000000011422', depto: '001.010.001.003', birthDate: '13102006', unitName: 'Unidade J. Candinho', name: 'JOELSON MICHAEL ARAUJO DO NASC', cpf: '05072168140' },
    { chapa: '000000011423', depto: '001.010.001.003', birthDate: '03022009', unitName: 'Unidade J. Candinho', name: 'GABRIELA VIANA AGUIAR', cpf: '09584481169' },
    { chapa: '000000011425', depto: '001.010.001.003', birthDate: '09022007', unitName: 'Unidade J. Candinho', name: 'LUAN DOS SANTOS RODRIGUES', cpf: '09589756123' },
    { chapa: '000000011426', depto: '001.010.001.003', birthDate: '05092007', unitName: 'Unidade J. Candinho', name: 'ISABELA FERNANDES RAMOS', cpf: '09726135109' },
    { chapa: '000000011427', depto: '001.010.001.003', birthDate: '21012008', unitName: 'Unidade J. Candinho', name: 'ANA CAROLYNA BATISTA DE SOUZA', cpf: '05062509386' },
    { chapa: '000000011428', depto: '001.010.001.003', birthDate: '10102007', unitName: 'Unidade J. Candinho', name: 'MAXSUEL FOGACA FERREIRA', cpf: '08957030174' },
    { chapa: '000000011429', depto: '001.010.001.003', birthDate: '05092008', unitName: 'Unidade J. Candinho', name: 'NICOLLY MESSIAS DOS SANTOS', cpf: '19262532725' },
    { chapa: '000000011430', depto: '001.010.001.003', birthDate: '23012007', unitName: 'Unidade J. Candinho', name: 'ANA LUISA HONORATO PEREIRA', cpf: '08710712151' },
    { chapa: '000000011431', depto: '001.010.001.003', birthDate: '12032007', unitName: 'Unidade J. Candinho', name: 'ANA VITORIA PEREIRA DA SILVA', cpf: '09712057100' },
    { chapa: '000000011433', depto: '001.010.001.003', birthDate: '17092008', unitName: 'Unidade J. Candinho', name: 'RENNER GUSTAVO FONSECA COSTA', cpf: '07999340111' },
    { chapa: '000000011434', depto: '001.010.001.003', birthDate: '20092008', unitName: 'Unidade J. Candinho', name: 'YASMIN GISELLY SOUSA DIAS', cpf: '09159646195' },
    { chapa: '000000011435', depto: '001.010.001.003', birthDate: '10092008', unitName: 'Unidade J. Candinho', name: 'ANTONIO DENILSON DE LIMA ARAUJ', cpf: '09698026177' },
    { chapa: '000000011436', depto: '001.010.001.003', birthDate: '16102006', unitName: 'Unidade J. Candinho', name: 'BRENO PEREIRA DOS SANTOS', cpf: '08968113106' },
    { chapa: '000000011438', depto: '001.010.001.003', birthDate: '04112006', unitName: 'Unidade J. Candinho', name: 'CARINA ALVES DE ALMEIDA', cpf: '07929530108' },
    { chapa: '000000011439', depto: '001.010.001.003', birthDate: '16052006', unitName: 'Unidade J. Candinho', name: 'KAUA FILIPE FRANKLIN SILVA', cpf: '07951829102' },
    { chapa: '000000011440', depto: '001.010.001.003', birthDate: '26022007', unitName: 'Unidade J. Candinho', name: 'JHULLY EMANUELY DOS SANTOS NER', cpf: '08238000165' },
    { chapa: '000000011441', depto: '001.010.001.003', birthDate: '12092008', unitName: 'Unidade J. Candinho', name: 'DAVI SOUZA DE AGUIAR', cpf: '09644137108' },
    { chapa: '000000011442', depto: '001.010.001.003', birthDate: '31072007', unitName: 'Unidade J. Candinho', name: 'DAVI CALEBE LIMA DA SILVA', cpf: '10878243119' },
    { chapa: '000000011443', depto: '001.010.001.003', birthDate: '30012007', unitName: 'Unidade J. Candinho', name: 'DOUGLAS SOUSA LINO', cpf: '07740919160' },
    { chapa: '000000011444', depto: '001.010.001.003', birthDate: '05032006', unitName: 'Unidade J. Candinho', name: 'EDUARDA RIBEIRO SOUSA LIMA', cpf: '08860014123' },
    { chapa: '000000011446', depto: '001.010.001.003', birthDate: '07042008', unitName: 'Unidade J. Candinho', name: 'HEITOR DE OLIVEIRA ROMAO', cpf: '05546657197' },
    { chapa: '000000011447', depto: '001.010.001.003', birthDate: '18042009', unitName: 'Unidade J. Candinho', name: 'FABIO VINICIUS XAVIER DE SOUSA', cpf: '07922764189' },
    { chapa: '000000011450', depto: '001.010.001.003', birthDate: '06092006', unitName: 'Unidade J. Candinho', name: 'EVELYN KESSIA GOMES DOS SANTOS', cpf: '10996912142' },
    { chapa: '000000011453', depto: '001.010.001.003', birthDate: '18052006', unitName: 'Unidade J. Candinho', name: 'GABRIELLY SOARES DE QUEIROZ', cpf: '07593802108' },
    { chapa: '000000011454', depto: '001.010.001.003', birthDate: '24092007', unitName: 'Unidade J. Candinho', name: 'JOAO VICTOR GOMES DE JESUS', cpf: '08674878105' },
    { chapa: '000000011456', depto: '001.010.001.003', birthDate: '28082008', unitName: 'Unidade J. Candinho', name: 'HORRANA DA SILVA FRANCA LIMA', cpf: '07695917109' },
    { chapa: '000000011458', depto: '001.010.001.003', birthDate: '12092008', unitName: 'Unidade J. Candinho', name: 'ISABELLA DA SILVA PEREIRA BARB', cpf: '07273219193' },
    { chapa: '000000011459', depto: '001.010.001.003', birthDate: '21012007', unitName: 'Unidade J. Candinho', name: 'JHENIFER CARLA DA TRINDADE MOR', cpf: '07663337107' },
    { chapa: '000000011460', depto: '001.010.001.003', birthDate: '30102008', unitName: 'Unidade J. Candinho', name: 'JOAO PEDRO DOS SANTOS DE OLIVE', cpf: '10531959155' },
    { chapa: '000000011461', depto: '001.010.001.003', birthDate: '08122006', unitName: 'Unidade J. Candinho', name: 'JOAO PEDRO LOPES LIRA', cpf: '08895352130' },
    { chapa: '000000011462', depto: '001.010.001.003', birthDate: '06022007', unitName: 'Unidade J. Candinho', name: 'JORDAN MICHAEL OLIVEIRA ALVES', cpf: '08708314101' },
    { chapa: '000000011463', depto: '001.010.001.003', birthDate: '03042008', unitName: 'Unidade J. Candinho', name: 'JULIA BATISTA CAETANO', cpf: '05746436135' },
    { chapa: '000000011464', depto: '001.010.001.003', birthDate: '02022006', unitName: 'Unidade J. Candinho', name: 'KAILANE SANTOS SILVA', cpf: '08280685189' },
    { chapa: '000000011465', depto: '001.010.001.003', birthDate: '14012008', unitName: 'Unidade J. Candinho', name: 'JULIA BEATRIZ VIDAL DA SILVA', cpf: '08718186122' },
    { chapa: '000000011470', depto: '001.010.001.003', birthDate: '17032006', unitName: 'Unidade J. Candinho', name: 'KATHELYN KALINE MACIEL PINTO', cpf: '08264480110' },
    { chapa: '000000011471', depto: '001.010.001.003', birthDate: '03082007', unitName: 'Unidade J. Candinho', name: 'KETLIN NICOLE GOMES DE ARAUJO', cpf: '09267270109' },
    { chapa: '000000011472', depto: '001.010.001.003', birthDate: '12092008', unitName: 'Unidade J. Candinho', name: 'GERLAN ANTUNES DE SOUZA', cpf: '07719307127' },
    { chapa: '000000011473', depto: '001.010.001.003', birthDate: '21052006', unitName: 'Unidade J. Candinho', name: 'GILVAN DO NASCIMENTO SILVA JUN', cpf: '08189336150' },
    { chapa: '000000011474', depto: '001.010.001.003', birthDate: '23082008', unitName: 'Unidade J. Candinho', name: 'GUILHERME NUNES DA COSTA', cpf: '08480069171' },
    { chapa: '000000011475', depto: '001.010.001.003', birthDate: '22122007', unitName: 'Unidade J. Candinho', name: 'HELOISA BATISTA DE MELO', cpf: '09074725163' },
    { chapa: '000000011476', depto: '001.010.001.003', birthDate: '06122007', unitName: 'Unidade J. Candinho', name: 'KAUA SILVA RODRIGUES', cpf: '08775321173' },
    { chapa: '000000011479', depto: '001.010.001.003', birthDate: '07092006', unitName: 'Unidade J. Candinho', name: 'NATHALIA MARTINS BARROS', cpf: '08724306185' },
    { chapa: '000000011481', depto: '001.010.001.003', birthDate: '20112005', unitName: 'Unidade J. Candinho', name: 'PEDRO HENRIQUE SANTOS DA SILVA', cpf: '07738680113' },
    { chapa: '000000011482', depto: '001.010.001.003', birthDate: '20112008', unitName: 'Unidade J. Candinho', name: 'LARA BEATRIZ NUNES BORGES', cpf: '04436505197' },
    { chapa: '000000011483', depto: '001.010.001.003', birthDate: '16112007', unitName: 'Unidade J. Candinho', name: 'POLLIANA CALDAS ARAUJO', cpf: '08651872151' },
    { chapa: '000000011484', depto: '001.010.001.003', birthDate: '19092008', unitName: 'Unidade J. Candinho', name: 'LAURA DE OLIVEIRA ARAUJO', cpf: '09590338151' },
    { chapa: '000000011488', depto: '001.010.001.003', birthDate: '22032006', unitName: 'Unidade J. Candinho', name: 'LETICIA MORAES FERNANDES', cpf: '07573771142' },
    { chapa: '000000011489', depto: '001.010.001.003', birthDate: '11022008', unitName: 'Unidade J. Candinho', name: 'THAYANE MAGALHAES DA SILVA', cpf: '09826174106' },
    { chapa: '000000011492', depto: '001.010.001.003', birthDate: '17102008', unitName: 'Unidade J. Candinho', name: 'LUIZ ARTHUR SOARES DOS SANTOS', cpf: '05440859144' },
    { chapa: '000000011493', depto: '001.010.001.003', birthDate: '26112007', unitName: 'Unidade J. Candinho', name: 'MARCUS FILIPE DE SOUZA TAVARES', cpf: '09191727170' },
    { chapa: '000000011494', depto: '001.010.001.003', birthDate: '10092006', unitName: 'Unidade J. Candinho', name: 'VINICIUS BARBOZA FARIAS', cpf: '08688964114' },
    { chapa: '000000011495', depto: '001.010.001.003', birthDate: '09082007', unitName: 'Unidade J. Candinho', name: 'YASMIM JANE FERREIRA BISPO', cpf: '09826591130' },
    { chapa: '000000011496', depto: '001.010.001.003', birthDate: '15032008', unitName: 'Unidade J. Candinho', name: 'ELISA REGINA TOMAZ DO NASCIMEN', cpf: '06560552195' },
    { chapa: '000000011497', depto: '001.010.001.003', birthDate: '18052007', unitName: 'Unidade J. Candinho', name: 'LAYS FERNANDA SOARES DOS SANTO', cpf: '04482110175' },
    { chapa: '000000011498', depto: '001.010.001.003', birthDate: '18112007', unitName: 'Unidade J. Candinho', name: 'LORENA REBECA TEIXEIRA RIOS', cpf: '03925193138' },
    { chapa: '000000011499', depto: '001.010.001.003', birthDate: '27022006', unitName: 'Unidade J. Candinho', name: 'LUCAS SILVA PINHEIRO', cpf: '08726004160' },
    { chapa: '000000011500', depto: '001.010.001.003', birthDate: '20092008', unitName: 'Unidade J. Candinho', name: 'LUIS FERNANDO ANDRADE DOS SANT', cpf: '06851543192' },
    { chapa: '000000011501', depto: '001.010.001.003', birthDate: '10092007', unitName: 'Unidade J. Candinho', name: 'LUIZ HENRIQUE SENA DA COSTA', cpf: '09246340140' },
    { chapa: '000000011502', depto: '001.010.001.003', birthDate: '07112008', unitName: 'Unidade J. Candinho', name: 'MATEUS FERREIRA VIEIRA', cpf: '08189256122' },
    { chapa: '000000011503', depto: '001.010.001.003', birthDate: '04042006', unitName: 'Unidade J. Candinho', name: 'MARIA EDUARDA DE MORAES RAMOS', cpf: '07793257103' },
    { chapa: '000000011504', depto: '001.010.001.003', birthDate: '26112007', unitName: 'Unidade J. Candinho', name: 'MATHEUS HENRIQUE DE SOUZA TAVA', cpf: '09191695112' },
    { chapa: '000000011505', depto: '001.010.001.003', birthDate: '26032007', unitName: 'Unidade J. Candinho', name: 'MONIQUE BIANO DA SILVA', cpf: '08310788126' },
    { chapa: '000000011509', depto: '001.010.001.003', birthDate: '06102006', unitName: 'Unidade J. Candinho', name: 'PEDRO HENRICK MATOS MEDEIROS', cpf: '08367444116' },
    { chapa: '000000011511', depto: '001.010.001.003', birthDate: '06122005', unitName: 'Unidade J. Candinho', name: 'PEDRO THIAGO PEREIRA FREIRE', cpf: '08720483147' },
    { chapa: '000000011512', depto: '001.010.001.003', birthDate: '12092006', unitName: 'Unidade J. Candinho', name: 'PRISCILA DE SOUSA NUNES', cpf: '71706592124' },
    { chapa: '000000011513', depto: '001.010.001.003', birthDate: '19102008', unitName: 'Unidade J. Candinho', name: 'RIHANNA DE OLIVEIRA CARNEIRO', cpf: '09614701196' },
    { chapa: '000000011515', depto: '001.010.001.003', birthDate: '22112005', unitName: 'Unidade J. Candinho', name: 'SAIURY SOARES DOS SANTOS', cpf: '07432238103' },
    { chapa: '000000011520', depto: '001.010.001.003', birthDate: '15082006', unitName: 'Unidade J. Candinho', name: 'VIVIANE EDUARDA MARTINS DE OLI', cpf: '07948975179' },
    { chapa: '000000011521', depto: '001.010.001.003', birthDate: '27022005', unitName: 'Unidade J. Candinho', name: 'LUCAS TAVARES DE SOUZA', cpf: '08730347165' },
    { chapa: '000000011523', depto: '001.010.001.003', birthDate: '17112006', unitName: 'Unidade J. Candinho', name: 'MARCOS HENRIQUE RIBEIRO NUNES', cpf: '03776688181' },
    { chapa: '000000011526', depto: '001.010.001.003', birthDate: '14122007', unitName: 'Unidade J. Candinho', name: 'DAVI REZENDE VIEIRA', cpf: '08379160118' },
    { chapa: '000000011527', depto: '001.010.001.003', birthDate: '29082008', unitName: 'Unidade J. Candinho', name: 'EMILLY VITORIA ALMEIDA LIMA PE', cpf: '06414439193' },
    { chapa: '000000011538', depto: '001.010.001.003', birthDate: '05062006', unitName: 'Unidade J. Candinho', name: 'PABLO FERNANDO LIMA DOS SANTOS', cpf: '08993269190' },
    { chapa: '000000011539', depto: '001.010.001.003', birthDate: '25082007', unitName: 'Unidade J. Candinho', name: 'PAULO RICARDO MARQUES DA CONCE', cpf: '07714972106' },
    { chapa: '000000011542', depto: '001.010.001.003', birthDate: '29092007', unitName: 'Unidade J. Candinho', name: 'VICTOR HUGO DA SILVA ROCHA', cpf: '08163435194' },
    { chapa: '000000011545', depto: '001.010.001.003', birthDate: '16042008', unitName: 'Unidade J. Candinho', name: 'LAUANY FERREIRA DE ABREU', cpf: '07867541179' },
    { chapa: '000000011546', depto: '001.010.001.003', birthDate: '13032006', unitName: 'Unidade J. Candinho', name: 'LEONARDO DE SOUSA SANTOS', cpf: '06627384116' },
    { chapa: '000000011547', depto: '001.010.001.003', birthDate: '18072008', unitName: 'Unidade J. Candinho', name: 'LETICIA TAINA DA MOTA DOS SANT', cpf: '09344481164' },
    { chapa: '000000011548', depto: '001.010.001.003', birthDate: '07012008', unitName: 'Unidade J. Candinho', name: 'LIVIA GOMES COSTA', cpf: '04835979109' },
    { chapa: '000000011550', depto: '001.010.001.003', birthDate: '04032007', unitName: 'Unidade J. Candinho', name: 'LUAN PABLO SOUZA MATTOS FONSEC', cpf: '03656963150' },
    { chapa: '000000011551', depto: '001.010.001.003', birthDate: '24122007', unitName: 'Unidade J. Candinho', name: 'LUCAS HENRI COSTA LIMA', cpf: '07405083188' },
    { chapa: '000000011552', depto: '001.010.001.003', birthDate: '02122007', unitName: 'Unidade J. Candinho', name: 'LUAN RINALDI DE OLIVEIRA', cpf: '09801358181' },
    { chapa: '000000011553', depto: '001.010.001.003', birthDate: '09052007', unitName: 'Unidade J. Candinho', name: 'LUCAS GABRIEL RODRIGUES LIMA', cpf: '08448603109' },
    { chapa: '000000011554', depto: '001.010.001.003', birthDate: '06072008', unitName: 'Unidade J. Candinho', name: 'LUCAS RAFAEL COSTA RIBEIRO', cpf: '09060463196' },
    { chapa: '000000011556', depto: '001.010.001.003', birthDate: '22032009', unitName: 'Unidade J. Candinho', name: 'KLECYO ANDERSON LEITE NUNES', cpf: '08863543151' },
    { chapa: '000000011559', depto: '001.010.001.003', birthDate: '03092008', unitName: 'Unidade J. Candinho', name: 'NICOLY CRISTINY RIBEIRO MENEZE', cpf: '04349521178' },
    { chapa: '000000011560', depto: '001.010.001.003', birthDate: '17102008', unitName: 'Unidade J. Candinho', name: 'RIQUELMI ALEXSANDRO COSTA DOS', cpf: '09013910181' },
    { chapa: '000000011562', depto: '001.010.001.003', birthDate: '30012009', unitName: 'Unidade J. Candinho', name: 'JHONATHAN RIBEIRO MENEZES', cpf: '62956133306' },
    { chapa: '000000011564', depto: '001.010.001.003', birthDate: '04082006', unitName: 'Unidade J. Candinho', name: 'KAUA GUTIERREZ GOMES DOS SANTO', cpf: '08777564146' },
    { chapa: '000000011565', depto: '001.010.001.003', birthDate: '02102004', unitName: 'Unidade J. Candinho', name: 'ALANA DE ALMEIDA FARIAS', cpf: '07943544161' },
    { chapa: '000000011566', depto: '001.010.001.003', birthDate: '10082007', unitName: 'Unidade J. Candinho', name: 'ALEXSANDRA SOARES DE SILVA', cpf: '08692102113' },
    { chapa: '000000011567', depto: '001.010.001.003', birthDate: '16062008', unitName: 'Unidade J. Candinho', name: 'ALICE DIAS DE SOUSA', cpf: '09286629184' },
    { chapa: '000000011568', depto: '001.010.001.003', birthDate: '05062007', unitName: 'Unidade J. Candinho', name: 'AMARA MACIEL AMORIM', cpf: '07712453195' },
    { chapa: '000000011569', depto: '001.010.001.003', birthDate: '19062009', unitName: 'Unidade J. Candinho', name: 'ANA BEATRIZ ALMEIDA LIMA', cpf: '10097339156' },
    { chapa: '000000011571', depto: '001.010.001.003', birthDate: '14122007', unitName: 'Unidade J. Candinho', name: 'LUIZ FERNANDO RODRIGUES DE SOU', cpf: '09090951164' },
    { chapa: '000000011574', depto: '001.010.001.003', birthDate: '29092006', unitName: 'Unidade J. Candinho', name: 'LUIZ MIGUEL FERNANDES AMORIM', cpf: '09214376174' },
    { chapa: '000000011575', depto: '001.010.001.003', birthDate: '08122006', unitName: 'Unidade J. Candinho', name: 'ANGELO ARTUR DOS SANTOS COSTA', cpf: '07772257198' },
    { chapa: '000000011576', depto: '001.010.001.003', birthDate: '06062008', unitName: 'Unidade J. Candinho', name: 'ANNE BEATRIZ CATULIO GOMES', cpf: '10133293173' },
    { chapa: '000000011578', depto: '001.010.001.003', birthDate: '29052008', unitName: 'Unidade J. Candinho', name: 'MAISA REIS RABELO DA SILVA', cpf: '06055519100' },
    { chapa: '000000011580', depto: '001.010.001.003', birthDate: '21032007', unitName: 'Unidade J. Candinho', name: 'MARIA CLARA DOS SANTOS', cpf: '71654196169' },
    { chapa: '000000011582', depto: '001.010.001.003', birthDate: '15052007', unitName: 'Unidade J. Candinho', name: 'MARIA EDUARDA ALVES MARTINS', cpf: '09555520100' },
    { chapa: '000000011585', depto: '001.010.001.003', birthDate: '23092006', unitName: 'Unidade J. Candinho', name: 'MATHEUS THIAGO LOURENA MENDES', cpf: '10348009143' },
    { chapa: '000000011586', depto: '001.010.001.003', birthDate: '12062006', unitName: 'Unidade J. Candinho', name: 'BIANCA SOUSA DANTAS', cpf: '06603575183' },
    { chapa: '000000011587', depto: '001.010.001.003', birthDate: '04032007', unitName: 'Unidade J. Candinho', name: 'ARIEL VITOR OLIVEIRA SOUSA', cpf: '09055874132' },
    { chapa: '000000011588', depto: '001.010.001.003', birthDate: '08012009', unitName: 'Unidade J. Candinho', name: 'BRUNO LUAN OLIVEIRA DOS SANTOS', cpf: '08930356109' },
    { chapa: '000000011591', depto: '001.010.001.003', birthDate: '05062008', unitName: 'Unidade J. Candinho', name: 'JADE LUIZA SANTANA DE ALMEIDA', cpf: '07742531186' },
    { chapa: '000000011592', depto: '001.010.001.003', birthDate: '22122007', unitName: 'Unidade J. Candinho', name: 'JHENNYFER VIEIRA SOARES DA SIL', cpf: '10411961136' },
    { chapa: '000000011593', depto: '001.010.001.003', birthDate: '19062008', unitName: 'Unidade J. Candinho', name: 'JOAO ALEXANDRE DA COSTA MACIEL', cpf: '06748533260' },
    { chapa: '000000011594', depto: '001.010.001.003', birthDate: '08062007', unitName: 'Unidade J. Candinho', name: 'JOAO HERLEY SOUSA LIMA', cpf: '10552926167' },
    { chapa: '000000011595', depto: '001.010.001.003', birthDate: '14022008', unitName: 'Unidade J. Candinho', name: 'JOAO PEDRO ROCHA DOS SANTOS', cpf: '07585882165' },
    { chapa: '000000011596', depto: '001.010.001.003', birthDate: '24052009', unitName: 'Unidade J. Candinho', name: 'DAVI ALVES PINHEIRO', cpf: '05005997180' },
    { chapa: '000000011597', depto: '001.010.001.003', birthDate: '01082007', unitName: 'Unidade J. Candinho', name: 'ANA BEATRIZ CAETANO GONCALVES', cpf: '11129696162' },
    { chapa: '000000011598', depto: '001.010.001.003', birthDate: '15012008', unitName: 'Unidade J. Candinho', name: 'DAVI RODRIGUES LEITAO', cpf: '07754660180' },
    { chapa: '000000011600', depto: '001.010.001.003', birthDate: '21072008', unitName: 'Unidade J. Candinho', name: 'JOAO VICTOR DA SILVA ARANTES', cpf: '08970658165' },
    { chapa: '000000011601', depto: '001.010.001.003', birthDate: '30122007', unitName: 'Unidade J. Candinho', name: 'DIEGO VERAS DE CARVALHO', cpf: '09173350150' },
    { chapa: '000000011602', depto: '001.010.001.003', birthDate: '05022009', unitName: 'Unidade J. Candinho', name: 'DIOGO MARTINS MENDANHA LEITE', cpf: '10839762143' },
    { chapa: '000000011603', depto: '001.010.001.003', birthDate: '04042008', unitName: 'Unidade J. Candinho', name: 'MICHAELLE NEVES DOS SANTOS', cpf: '07887189160' },
    { chapa: '000000011606', depto: '001.010.001.003', birthDate: '20082005', unitName: 'Unidade J. Candinho', name: 'MARIA EDUARDA LISBOA TEIXEIRA', cpf: '08189259148' },
    { chapa: '000000011607', depto: '001.010.001.003', birthDate: '27062007', unitName: 'Unidade J. Candinho', name: 'EDUARDA VITORIA MIRANDA DOS AN', cpf: '09018228176' },
    { chapa: '000000011608', depto: '001.010.001.003', birthDate: '23032007', unitName: 'Unidade J. Candinho', name: 'MARIA FRANCISCA MARQUES DE CAR', cpf: '04947847174' },
    { chapa: '000000011609', depto: '001.010.001.003', birthDate: '26112007', unitName: 'Unidade J. Candinho', name: 'ELLEN VITORIA BRITO DE SOUZA', cpf: '10838747132' },
    { chapa: '000000011610', depto: '001.010.001.003', birthDate: '21012008', unitName: 'Unidade J. Candinho', name: 'KEILE GABRIELI SOUSA DOS ANJOS', cpf: '08654228180' },
    { chapa: '000000011612', depto: '001.010.001.003', birthDate: '02052007', unitName: 'Unidade J. Candinho', name: 'KELVIN HENRIQUE MENDES SOARES', cpf: '09161233161' },
    { chapa: '000000011614', depto: '001.010.001.003', birthDate: '15042009', unitName: 'Unidade J. Candinho', name: 'ELOISA NOGUEIRA DOS SANTOS', cpf: '10131062107' },
    { chapa: '000000011615', depto: '001.010.001.003', birthDate: '19072007', unitName: 'Unidade J. Candinho', name: 'CAUA FRAGOSO DE ARAUJO', cpf: '07789735144' },
    { chapa: '000000011619', depto: '001.010.001.003', birthDate: '09062009', unitName: 'Unidade J. Candinho', name: 'CLARICE NASCIMENTO NUNES', cpf: '07736192162' },
    { chapa: '000000011620', depto: '001.010.001.003', birthDate: '14042009', unitName: 'Unidade J. Candinho', name: 'JOSUE DA SILVA', cpf: '08721740186' },
    { chapa: '000000011623', depto: '001.010.001.003', birthDate: '15072008', unitName: 'Unidade J. Candinho', name: 'JULIA DA SILVA ANIZIO LEAO', cpf: '10115581146' },
    { chapa: '000000011624', depto: '001.010.001.003', birthDate: '12022008', unitName: 'Unidade J. Candinho', name: 'EMILLY DOS SANTOS SILVA', cpf: '06684452117' },
    { chapa: '000000011625', depto: '001.010.001.003', birthDate: '21102008', unitName: 'Unidade J. Candinho', name: 'ESTELA DE PAULA NASCIMENTO', cpf: '08234092103' },
    { chapa: '000000011626', depto: '001.010.001.003', birthDate: '22052008', unitName: 'Unidade J. Candinho', name: 'ESTER AZEVEDO DA SILVA', cpf: '09870426107' },
    { chapa: '000000011628', depto: '001.010.001.003', birthDate: '25012008', unitName: 'Unidade J. Candinho', name: 'EVELYN GEOVANA GOMES BARBOSA', cpf: '09614992140' },
    { chapa: '000000011631', depto: '001.010.001.003', birthDate: '26082006', unitName: 'Unidade J. Candinho', name: 'JUNYOR PEREIRA DE LIMA', cpf: '10642353107' },
    { chapa: '000000011633', depto: '001.010.001.003', birthDate: '20112006', unitName: 'Unidade J. Candinho', name: 'KARINA LIMA DE SOUSA', cpf: '08803440160' },
    { chapa: '000000011634', depto: '001.010.001.003', birthDate: '03062008', unitName: 'Unidade J. Candinho', name: 'HELLANO PORTO LACERDA', cpf: '08652292108' },
    { chapa: '000000011635', depto: '001.010.001.003', birthDate: '11112007', unitName: 'Unidade J. Candinho', name: 'GEOVANA DIAS DOS SANTOS', cpf: '08950082110' },
    { chapa: '000000011636', depto: '001.010.001.003', birthDate: '17092007', unitName: 'Unidade J. Candinho', name: 'HELOISA MARQUES DE MOURA', cpf: '07669124180' },
    { chapa: '000000011637', depto: '001.010.001.003', birthDate: '18052007', unitName: 'Unidade J. Candinho', name: 'IGOR CAMPOS DA SILVA', cpf: '09019333178' },
    { chapa: '000000011638', depto: '001.010.001.003', birthDate: '13112006', unitName: 'Unidade J. Candinho', name: 'GUILHERME CONCEICAO SILVA', cpf: '08480687185' },
    { chapa: '000000011640', depto: '001.010.001.003', birthDate: '29112006', unitName: 'Unidade J. Candinho', name: 'KAROLAINY OLIVEIRA MACIEL', cpf: '08770574197' },
    { chapa: '000000011642', depto: '001.010.001.003', birthDate: '06052008', unitName: 'Unidade J. Candinho', name: 'GUSTAVO ASSUNCAO NUNES', cpf: '09008605104' },
    { chapa: '000000011643', depto: '001.010.001.003', birthDate: '04062008', unitName: 'Unidade J. Candinho', name: 'ISAAC BEZERRA DOS SANTOS', cpf: '07745564123' },
    { chapa: '000000011644', depto: '001.010.001.003', birthDate: '01042008', unitName: 'Unidade J. Candinho', name: 'ISABELLY SOUSA SILVA', cpf: '08259318199' },
    { chapa: '000000011647', depto: '001.010.001.003', birthDate: '07052008', unitName: 'Unidade J. Candinho', name: 'HELLORA GABRIELLY DOS SANTOS D', cpf: '09903390173' },
    { chapa: '000000011648', depto: '001.010.001.003', birthDate: '05052007', unitName: 'Unidade J. Candinho', name: 'KAUAN MOREIRA DA SILVA', cpf: '10209418125' },
    { chapa: '000000011649', depto: '001.010.001.003', birthDate: '29082008', unitName: 'Unidade J. Candinho', name: 'HENZO GABRIEL CAMARGO SANTOS', cpf: '05314954184' },
    { chapa: '000000011650', depto: '001.010.001.003', birthDate: '05022009', unitName: 'Unidade J. Candinho', name: 'IASMIYN NOGUEIRA XAVIER', cpf: '06909711173' },
    { chapa: '000000011653', depto: '001.010.001.003', birthDate: '19042008', unitName: 'Unidade J. Candinho', name: 'MARIANE PAULINO SOUSA', cpf: '07734306101' },
    { chapa: '000000011655', depto: '001.010.001.003', birthDate: '06102005', unitName: 'Unidade J. Candinho', name: 'MATHEUS PEREIRA DE DEUS SANTOS', cpf: '09886604158' },
    { chapa: '000000011656', depto: '001.010.001.003', birthDate: '12022007', unitName: 'Unidade J. Candinho', name: 'MAYCON GOUVEIA DOS SANTOS', cpf: '10841524106' },
    { chapa: '000000011661', depto: '001.010.001.003', birthDate: '15072009', unitName: 'Unidade J. Candinho', name: 'ISAAC SOUSA DE MATOS', cpf: '08979704119' },
    { chapa: '000000011662', depto: '001.010.001.003', birthDate: '01072009', unitName: 'Unidade J. Candinho', name: 'YASMIN VITORIA DOS SANTOS TEIX', cpf: '10948957174' },
    { chapa: '000000011663', depto: '001.010.001.003', birthDate: '26122007', unitName: 'Unidade J. Candinho', name: 'JOAO VITOR SILVA DOS SANTOS', cpf: '08303438140' },
    { chapa: '000000011664', depto: '001.010.001.003', birthDate: '30032007', unitName: 'Unidade J. Candinho', name: 'GUILHERME BARBOSA DE CAMARGO', cpf: '05857223156' },
    { chapa: '000000011665', depto: '001.010.001.003', birthDate: '26102007', unitName: 'Unidade J. Candinho', name: 'JOELSON PEREIRA SILVA', cpf: '09013759181' },
    { chapa: '000000011666', depto: '001.010.001.003', birthDate: '03122004', unitName: 'Unidade J. Candinho', name: 'JOYCE ADRIELLY FERREIRA RODRIG', cpf: '10520544129' },
    { chapa: '000000011667', depto: '001.010.001.003', birthDate: '07082008', unitName: 'Unidade J. Candinho', name: 'YUDI CAMPOS DE CASTRO', cpf: '08976803167' },
    { chapa: '000000011668', depto: '001.010.001.003', birthDate: '17022009', unitName: 'Unidade J. Candinho', name: 'KANAUA IKARO DE ARAUJO NEVES', cpf: '10734283113' },
    { chapa: '000000011670', depto: '001.010.001.003', birthDate: '19092008', unitName: 'Unidade J. Candinho', name: 'THAYLA MHAYNAN FERREIRA DE SAN', cpf: '06977476117' },
    { chapa: '000000011671', depto: '001.010.001.003', birthDate: '10062005', unitName: 'Unidade J. Candinho', name: 'KAYLANNE AISHA ALVES DE ARAGAO', cpf: '06310684140' },
    { chapa: '000000011673', depto: '001.010.001.003', birthDate: '11052009', unitName: 'Unidade J. Candinho', name: 'YURI GUILHERME DUTRA BORGES', cpf: '08463318100' },
    { chapa: '000000011674', depto: '001.010.001.003', birthDate: '05082005', unitName: 'Unidade J. Candinho', name: 'NOEMY ELIZABETE GOMES DE LIMA', cpf: '07480502133' },
    { chapa: '000000011675', depto: '001.010.001.003', birthDate: '21072009', unitName: 'Unidade J. Candinho', name: 'PAULO JUNIOR SOARES COSTA', cpf: '09926195130' },
    { chapa: '000000011677', depto: '001.010.001.003', birthDate: '13042009', unitName: 'Unidade J. Candinho', name: 'PEDRO HENRIQUE CUNHA CARVALHO', cpf: '07670698110' },
    { chapa: '000000011678', depto: '001.010.001.003', birthDate: '24082008', unitName: 'Unidade J. Candinho', name: 'PEDRO HENRIQUE PEREIRA DOS SAN', cpf: '09533219165' },
    { chapa: '000000011679', depto: '001.010.001.003', birthDate: '02052007', unitName: 'Unidade J. Candinho', name: 'PEDRO HENRIQUE SOUSA FREITAS', cpf: '08664295140' },
    { chapa: '000000011680', depto: '001.010.001.003', birthDate: '16102008', unitName: 'Unidade J. Candinho', name: 'PEDRO RYAN ALVES BATISTA', cpf: '08503007118' },
    { chapa: '000000011681', depto: '001.010.001.003', birthDate: '26062009', unitName: 'Unidade J. Candinho', name: 'MAYRA ELLOA MARTINS COELHO', cpf: '09119723156' },
    { chapa: '000000011682', depto: '001.010.001.003', birthDate: '13092008', unitName: 'Unidade J. Candinho', name: 'PIETRO SOARES QUEIROZ', cpf: '09183913181' },
    { chapa: '000000011683', depto: '001.010.001.003', birthDate: '01052009', unitName: 'Unidade J. Candinho', name: 'NICOLLY ALVES BARBOSA', cpf: '08776977102' },
    { chapa: '000000011684', depto: '001.010.001.003', birthDate: '23112006', unitName: 'Unidade J. Candinho', name: 'RAFAEL BARROS NEVES DA SILVA', cpf: '07695165131' },
    { chapa: '000000011685', depto: '001.010.001.003', birthDate: '13092007', unitName: 'Unidade J. Candinho', name: 'THAYNA ALINE BISPO ALVES', cpf: '08939572165' },
    { chapa: '000000011686', depto: '001.010.001.003', birthDate: '11082005', unitName: 'Unidade J. Candinho', name: 'RAFAELA OLIVEIRA RODRIGUES', cpf: '07685881110' },
    { chapa: '000000011687', depto: '001.010.001.003', birthDate: '29042008', unitName: 'Unidade J. Candinho', name: 'VICTOR HUGO NOGUEIRA SILVA', cpf: '05420542137' },
    { chapa: '000000011688', depto: '001.010.001.003', birthDate: '21022007', unitName: 'Unidade J. Candinho', name: 'VICTORIA REBECCA DA SILVA SANT', cpf: '03855688192' },
    { chapa: '000000011691', depto: '001.010.001.003', birthDate: '14112007', unitName: 'Unidade J. Candinho', name: 'VITORIA HELENA MARTINS DA SILV', cpf: '06981823160' },
    { chapa: '000000011692', depto: '001.010.001.003', birthDate: '22112006', unitName: 'Unidade J. Candinho', name: 'TIAGO DE SOUSA RODRIGUES', cpf: '08961849190' },
    { chapa: '000000011694', depto: '001.010.001.003', birthDate: '03032008', unitName: 'Unidade J. Candinho', name: 'VITORIA MUNIZ DE SOUZA', cpf: '07316263113' },
    { chapa: '000000011701', depto: '001.010.001.003', birthDate: '07102006', unitName: 'Unidade J. Candinho', name: 'TAIS DE SOUZA VIEIRA', cpf: '08112818177' },
    { chapa: '000000011702', depto: '001.010.001.003', birthDate: '05092008', unitName: 'Unidade J. Candinho', name: 'RAFAEL MONTEIRO LIMA', cpf: '09591156170' },
    { chapa: '000000011703', depto: '001.010.001.003', birthDate: '31052008', unitName: 'Unidade J. Candinho', name: 'WASHINGTON SOARES DA CONCEICAO', cpf: '10130752185' },
    { chapa: '000000011707', depto: '001.010.001.003', birthDate: '28102006', unitName: 'Unidade J. Candinho', name: 'TALES SANTOS MATOSO', cpf: '07668441107' },
    { chapa: '000000011708', depto: '001.010.001.003', birthDate: '27102007', unitName: 'Unidade J. Candinho', name: 'FLAVIA VALERIA GONCALVES DE SO', cpf: '09000359198' },
    { chapa: '000000011714', depto: '001.010.001.003', birthDate: '30102005', unitName: 'Unidade J. Candinho', name: 'EDUARDA COSTA ALENCAR', cpf: '08961895117' },
    { chapa: '000000011715', depto: '001.010.001.003', birthDate: '02102005', unitName: 'Unidade J. Candinho', name: 'CRYSLAINE FERREIRA MARTINS', cpf: '08868779110' },
    { chapa: '000000011716', depto: '001.010.001.003', birthDate: '08012007', unitName: 'Unidade J. Candinho', name: 'DANIELLY BATISTA RODRIGUES', cpf: '06702464177' },
    { chapa: '000000011721', depto: '001.010.001.003', birthDate: '13032008', unitName: 'Unidade J. Candinho', name: 'NICOLY KELLY GOMES FIGUEREDO', cpf: '09800072160' },
    { chapa: '000000011722', depto: '001.010.001.003', birthDate: '23042007', unitName: 'Unidade J. Candinho', name: 'NICOLE KETLLEY SANTOS SOUSA', cpf: '09920383163' },
    { chapa: '000000011725', depto: '001.010.001.003', birthDate: '08082007', unitName: 'Unidade J. Candinho', name: 'INGRID NOVAIS COSTA', cpf: '08552512122' },
    { chapa: '000000011726', depto: '001.010.001.003', birthDate: '18102007', unitName: 'Unidade J. Candinho', name: 'MARIA EDUARDA DA COSTA SILVA', cpf: '05911937107' },
    { chapa: '000000011729', depto: '001.010.001.003', birthDate: '20062009', unitName: 'Unidade J. Candinho', name: 'YAN SANTOS DA SILVA', cpf: '09647806159' },
    { chapa: '000000011730', depto: '001.010.001.003', birthDate: '26102008', unitName: 'Unidade J. Candinho', name: 'ANA BEATRIZ ALVES ROCHA', cpf: '09406755106' },
    { chapa: '000000011741', depto: '001.010.001.003', birthDate: '23102009', unitName: 'Unidade J. Candinho', name: 'JENNYFER CAMILLY LIMA DA SILVA', cpf: '09048743117' },
    { chapa: '000000011742', depto: '001.010.001.003', birthDate: '23022008', unitName: 'Unidade J. Candinho', name: 'GABRIEL SOUZA DE OLIVEIRA', cpf: '08897197132' },
    { chapa: '000000011745', depto: '001.010.001.003', birthDate: '21082006', unitName: 'Unidade J. Candinho', name: 'LUCIA HELENA DA CONCEICAO DOS', cpf: '09453549169' },
    { chapa: '000000011746', depto: '001.010.001.003', birthDate: '28042007', unitName: 'Unidade J. Candinho', name: 'MARIA CLARA GOMES DE FARIAS', cpf: '09418220105' },
    { chapa: '000000011747', depto: '001.010.001.003', birthDate: '18032008', unitName: 'Unidade J. Candinho', name: 'GUSTAVO CAMPOS MARTINS', cpf: '06363720141' },
    { chapa: '000000011748', depto: '001.010.001.003', birthDate: '06092007', unitName: 'Unidade J. Candinho', name: 'SAMUEL FERNANDES DOS SANTOS', cpf: '07192758140' },
    { chapa: '000000011749', depto: '001.010.001.003', birthDate: '20052008', unitName: 'Unidade J. Candinho', name: 'VITORIA SANTANA PIMENTEL', cpf: '09528996124' },
    { chapa: '000000011758', depto: '001.010.001.003', birthDate: '16092008', unitName: 'Unidade J. Candinho', name: 'KAUAN LYNCON CUNHA DA CONCEICA', cpf: '08737313100' },
    { chapa: '000000011759', depto: '001.010.001.003', birthDate: '17092007', unitName: 'Unidade J. Candinho', name: 'PEDRO ARTHUR ALVES DE ANDRADE', cpf: '10495026123' },
    { chapa: '000000011761', depto: '001.010.001.003', birthDate: '10122007', unitName: 'Unidade J. Candinho', name: 'LARISSA RODRIGUES MENDANHA', cpf: '09839637118' },
    { chapa: '000000011762', depto: '001.010.001.003', birthDate: '21032007', unitName: 'Unidade J. Candinho', name: 'JOAO PEDRO LIMA RODRIGUES', cpf: '09804468131' },
    { chapa: '000000011763', depto: '001.010.001.003', birthDate: '18062007', unitName: 'Unidade J. Candinho', name: 'MARIA EDUARDA LIMA DA SILVA', cpf: '07657899140' },
    { chapa: '000000011766', depto: '001.010.001.003', birthDate: '20072008', unitName: 'Unidade J. Candinho', name: 'MARIA LUCILENE ALVES', cpf: '08992941110' },
    { chapa: '000000011768', depto: '001.010.001.003', birthDate: '29112008', unitName: 'Unidade J. Candinho', name: 'HYARLLEI SA DA SILVA', cpf: '09930327100' },
    { chapa: '000000011770', depto: '001.010.001.003', birthDate: '30032005', unitName: 'Unidade J. Candinho', name: 'LORENNA ANDRADE DE SOUZA', cpf: '07749537139' },
    { chapa: '000000011771', depto: '001.010.001.003', birthDate: '21052009', unitName: 'Unidade J. Candinho', name: 'MATHEUS GABRIEL SZEWINSK CAVAL', cpf: '09817592111' },
];

// --- LÓGICA DA APLICAÇÃO ---
document.addEventListener('DOMContentLoaded', () => {
    const dbMap = new Map(employeeDatabase.map(emp => [emp.chapa, emp]));

    // Preenche dados na tela
    document.getElementById('companyName').textContent = companyData.companyName;
    document.getElementById('clientCode').textContent = companyData.clientCode;
    document.getElementById('unitName').textContent = deliveryUnit.unitName;
    document.getElementById('unitAddress').textContent = `${deliveryUnit.address}, ${deliveryUnit.number} - ${deliveryUnit.neighborhood}, ${deliveryUnit.city} - ${deliveryUnit.state}`;
    
    const csvFileInput = document.getElementById('csvFile');
    const fileChosenSpan = document.getElementById('file-chosen');
    csvFileInput.addEventListener('change', () => {
        fileChosenSpan.textContent = csvFileInput.files[0] ? csvFileInput.files[0].name : 'Escolha um arquivo...';
    });
    
    // Define data de hoje como padrão
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    document.getElementById('releaseDate').value = `${yyyy}-${mm}-${dd}`;
    document.getElementById('referenceMonth').value = mm;

    // Funções de formatação (padding)
    const padRight = (str, length, char = ' ') => String(str).padEnd(length, char);
    const padLeft = (num, length, char = '0') => String(num).padStart(length, char);

    // Botão de gerar
    document.getElementById('generateBtn').addEventListener('click', () => {
        const releaseDateInput = document.getElementById('releaseDate').value;
        const referenceMonth = document.getElementById('referenceMonth').value;
        const csvFile = document.getElementById('csvFile').files[0];
        const resultDiv = document.getElementById('result');
        const messageDiv = document.getElementById('message');

        // Validações
        if (!releaseDateInput || !csvFile) {
            showMessage('Por favor, preencha a data de liberação e escolha um arquivo CSV.', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                const csvData = parseCSV(event.target.result);
                const orderData = processOrder(csvData);
                if(orderData.validEntries.length > 0) {
                    const txtContent = generateTxtFile(orderData.validEntries, releaseDateInput, referenceMonth);
                    setupDownload(txtContent, releaseDateInput);
                    let successMessage = `Arquivo gerado com sucesso para ${orderData.validEntries.length} funcionários.`;
                    if(orderData.invalidChapas.length > 0) {
                        successMessage += ` <br>Atenção: ${orderData.invalidChapas.length} chapas do CSV não foram encontradas na base de dados: ${orderData.invalidChapas.join(', ')}.`;
                    }
                     showMessage(successMessage, 'success');
                } else {
                     showMessage(`Nenhuma chapa válida encontrada no arquivo CSV. Verifique o conteúdo do arquivo. <br>Chapas não encontradas: ${orderData.invalidChapas.join(', ')}`, 'error');
                }
            } catch (e) {
                showMessage(`Erro ao processar o arquivo: ${e.message}`, 'error');
                console.error(e);
            }
        };
        reader.onerror = () => showMessage('Não foi possível ler o arquivo.', 'error');
        reader.readAsText(csvFile);
    });

    function parseCSV(csvText) {
        const lines = csvText.trim().split(/\r\n|\n/);
        const data = [];
        // Ignora o cabeçalho se houver
        const startIndex = isNaN(parseInt(lines[0].split(/[,;]/)[0])) ? 1 : 0;
        
        for(let i = startIndex; i < lines.length; i++) {
            const line = lines[i].trim();
            if(line) {
                const parts = line.split(/[,;]/);
                if(parts.length >= 2) {
                    const chapa = padLeft(parts[0].trim(), 12);
                    const valor = parseFloat(parts[1].trim().replace(',', '.'));
                     if(chapa && !isNaN(valor)) {
                        data.push({ chapa, valor });
                    }
                }
            }
        }
        return data;
    }

    function processOrder(csvData) {
        const validEntries = [];
        const invalidChapas = [];

        for (const item of csvData) {
            const employee = dbMap.get(item.chapa);
            if (employee) {
                validEntries.push({ ...employee, value: item.valor });
            } else {
                invalidChapas.push(item.chapa);
            }
        }
        return { validEntries, invalidChapas };
    }

    function generateTxtFile(orderData, releaseDateStr, refMonth) {
        const lines = [];
        let totalValue = 0;
        let sequence = 1;

        const generationDate = new Date();
        const genDateFormatted = `${generationDate.getFullYear()}${padLeft(generationDate.getMonth() + 1, 2)}${padLeft(generationDate.getDate(), 2)}`;
        const genTimeFormatted = `${padLeft(generationDate.getHours(), 2)}.${padLeft(generationDate.getMinutes(), 2)}.${padLeft(generationDate.getSeconds(), 2)}`;
        const releaseDateFormatted = releaseDateStr.replace(/-/g, '');

        // 1. Header do Arquivo (LSUP5)
        const fileHeader = 'LSUP5' +
            padRight(companyData.user, 8) +
            padRight('', 11) +
            padRight(genDateFormatted, 8) +
            padRight(genTimeFormatted, 8) +
            padRight('LAYOUT-16/06/2014', 17) +
            padRight('', 107);
        lines.push(fileHeader);
        
        // 2. Header do Produto (TA020A)
        const productHeader = 'TA020A' +
            padLeft(companyData.clientCode, 10) +
            padRight(companyData.companyName, 24) +
            padRight('', 6) +
            padRight(genDateFormatted, 8) +
            padRight(releaseDateFormatted, 8) +
            padRight('', 17) +
            padRight(refMonth, 2) +
            padRight('', 19) +
            '04' +
            '33' + // TA = 33, TR = 34
            padRight('', 48) +
            'SUP' +
            padLeft(sequence++, 6);
        lines.push(productHeader);
        
        // 3. Unidade de Entrega (TA022)
        const unitRecord = 'TA022' +
            padRight(deliveryUnit.unitName, 26) +
            padRight(deliveryUnit.addressType, 4) +
            padRight(deliveryUnit.address, 30) +
            padRight(deliveryUnit.number, 6) +
            padRight(deliveryUnit.complement, 10) +
            padRight(deliveryUnit.city, 25) +
            padRight(deliveryUnit.neighborhood, 15) +
            padLeft(deliveryUnit.zipCode, 5) +
            padRight(deliveryUnit.state, 2) +
            padRight(deliveryUnit.contactPerson, 20) +
            padLeft(deliveryUnit.zipCodeComplement, 3) +
            padRight('', 7) +
            padLeft(sequence++, 6);
        lines.push(unitRecord);

        // 4. Registros de Funcionários (TA023)
        for (const emp of orderData) {
            const valueFormatted = padLeft(Math.round(emp.value * 100), 9);
            totalValue += emp.value;

            const employeeRecord = 'TA023' +
                padRight(emp.depto, 26) +
                padLeft(emp.chapa, 12) +
                padRight(emp.birthDate, 8) +
                padRight('', 18) +
                padRight(emp.unitName, 26) +
                '00101' +
                valueFormatted +
                'AE' + // A=Alimentação, R=Restaurante; E=Eletrônico
                padRight(emp.name, 30) +
                padRight('', 6) +
                padLeft(emp.cpf, 11) +
                padLeft(sequence++, 6);
            lines.push(employeeRecord);
        }

        // 5. Trailler do Produto (TA029)
        const totalValueFormatted = padLeft(Math.round(totalValue * 100), 14);
        const productTrailer = 'TA029' +
            padLeft(orderData.length, 8) +
            totalValueFormatted +
            padRight('', 131) +
            padLeft(sequence++, 6);
        lines.push(productTrailer);

        // 6. Trailler do Arquivo (LSUP9)
        const fileTrailer = 'LSUP9' +
            padLeft(1, 8) + // Qtd Headers (1 de produto)
            padLeft(1, 8) + // Qtd Trailers (1 de produto)
            padLeft(orderData.length + 1, 8) + // Qtd registros (funcionários + unidade)
            padRight('', 277);
        lines.push(fileTrailer);

        return lines.join('\r\n');
    }
    
    function setupDownload(content, releaseDate) {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const downloadLink = document.getElementById('downloadLink');
        const filename = `PEDIDO_TICKET_${releaseDate.replace(/-/g, '')}.txt`;

        downloadLink.href = url;
        downloadLink.download = filename;
        document.getElementById('download-container').classList.remove('hidden');
    }

    function showMessage(msg, type = 'success') {
        const messageDiv = document.getElementById('message');
        const resultDiv = document.getElementById('result');
        const downloadContainer = document.getElementById('download-container');

        messageDiv.innerHTML = msg;
        if (type === 'success') {
            messageDiv.className = 'p-4 mb-4 text-sm text-green-800 rounded-lg bg-green-100';
        } else {
            messageDiv.className = 'p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100';
            downloadContainer.classList.add('hidden');
        }
        resultDiv.classList.remove('hidden');
    }
});

