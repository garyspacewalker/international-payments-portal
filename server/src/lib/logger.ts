import morgan from 'morgan';


// Avoid logging sensitive bodies
export const logger = morgan(':method :url :status :res[content-length] - :response-time ms');