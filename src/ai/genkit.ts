import {genkit} from 'genkit';
import {ollama} from 'genkitx-ollama';

export const ai = genkit({
  plugins: [
    ollama({
      models: [{name: 'phi3:mini', kind: 'chat'}],
      serverAddress: 'http://localhost:11434',
    }),
  ],
  
});
