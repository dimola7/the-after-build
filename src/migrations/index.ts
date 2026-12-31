import * as migration_20261231_015214_initial_content_model from './20261231_015214_initial_content_model';
import * as migration_20261231_080729_section_labels from './20261231_080729_section_labels';

export const migrations = [
  {
    up: migration_20261231_015214_initial_content_model.up,
    down: migration_20261231_015214_initial_content_model.down,
    name: '20261231_015214_initial_content_model',
  },
  {
    up: migration_20261231_080729_section_labels.up,
    down: migration_20261231_080729_section_labels.down,
    name: '20261231_080729_section_labels'
  },
];
