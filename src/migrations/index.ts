import * as migration_20261231_015214_initial_content_model from './20261231_015214_initial_content_model';
import * as migration_20261231_080729_section_labels from './20261231_080729_section_labels';
import * as migration_20261231_082836_call_to_action from './20261231_082836_call_to_action';

export const migrations = [
  {
    up: migration_20261231_015214_initial_content_model.up,
    down: migration_20261231_015214_initial_content_model.down,
    name: '20261231_015214_initial_content_model',
  },
  {
    up: migration_20261231_080729_section_labels.up,
    down: migration_20261231_080729_section_labels.down,
    name: '20261231_080729_section_labels',
  },
  {
    up: migration_20261231_082836_call_to_action.up,
    down: migration_20261231_082836_call_to_action.down,
    name: '20261231_082836_call_to_action'
  },
];
