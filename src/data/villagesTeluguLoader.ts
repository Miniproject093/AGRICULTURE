import { teluguVillagesDatabase } from './villagesDataTelugu';
import { engToTeluguDistricts } from './districtsMap';
import { englishToTeluguState } from '@/lib/localizationUtils';

// Load Telugu villages CSV and merge into teluguVillagesDatabase
export async function loadTeluguVillagesFromCSV(url = '/villages_te.csv') {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.warn('Could not fetch Telugu villages CSV:', res.statusText);
      return;
    }

    const text = await res.text();
    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#'));
    if (lines.length <= 1) return; // nothing beyond header

    const header = lines[0].split(',').map(h => h.trim().toLowerCase());
    const stateIdx = header.indexOf('state');
    const districtIdx = header.indexOf('district');
    const villageIdx = header.indexOf('village');
    const teluguVillageIdx = header.indexOf('telugu_village');
    const teluguStateIdx = header.indexOf('telugu_state');
    const teluguDistrictIdx = header.indexOf('telugu_district');

    if (stateIdx === -1 || districtIdx === -1 || villageIdx === -1 || teluguVillageIdx === -1) {
      console.warn('villages_te.csv missing required headers: state,district,village,telugu_village');
      return;
    }

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',').map(c => c.trim());
      const enState = cols[stateIdx] || '';
      const enDistrict = cols[districtIdx] || '';
      const enVillage = cols[villageIdx] || '';
      const teVillage = cols[teluguVillageIdx] || '';
      const teStateProvided = teluguStateIdx >= 0 ? (cols[teluguStateIdx] || '') : '';
      const teDistrictProvided = teluguDistrictIdx >= 0 ? (cols[teluguDistrictIdx] || '') : '';

      if (!enState || !enDistrict || !enVillage || !teVillage) continue;

      // Determine Telugu keys for state/district
      const teState = teStateProvided || englishToTeluguState(enState) || enState;
      const mapping = engToTeluguDistricts[enState] || {};
      const teDistrict = teDistrictProvided || mapping[enDistrict] || enDistrict;

      if (!teluguVillagesDatabase[teState]) teluguVillagesDatabase[teState] = {};
      if (!teluguVillagesDatabase[teState][teDistrict]) teluguVillagesDatabase[teState][teDistrict] = [];

      // Avoid duplicates
      if (!teluguVillagesDatabase[teState][teDistrict].includes(teVillage)) {
        teluguVillagesDatabase[teState][teDistrict].push(teVillage);
      }
    }

    console.info('Loaded Telugu villages CSV and merged into teluguVillagesDatabase');
  } catch (err) {
    console.warn('Error loading Telugu villages CSV:', err);
  }
}
