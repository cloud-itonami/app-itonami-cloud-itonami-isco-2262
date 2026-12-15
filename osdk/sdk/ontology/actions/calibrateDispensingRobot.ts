import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateDispensingRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    calibrationStatus: {
      displayName: 'CalibrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastCalibratedAt: {
      displayName: 'LastCalibratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationalHours: {
      displayName: 'OperationalHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotModel: {
      displayName: 'RobotModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a calibration cycle for the robot and updates calibration status and timestamp.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly calibrationStatus: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCalibratedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationalHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly robotModel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a calibration cycle for the robot and updates calibration status and timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateDispensingRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateDispensingRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a calibration cycle for the robot and updates calibration status and timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"boolean">} calibrationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibratedAt
 * @param {ActionParam.PrimitiveType<"integer">} [operationalHours]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} robotModel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateDispensingRobot extends ActionDefinition<calibrateDispensingRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateDispensingRobot';
    description: 'Triggers a calibration cycle for the robot and updates calibration status and timestamp.';
    displayName: 'Calibrate Dispensing Robot';
    modifiedEntities: {
      DispensingRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateDispensingRobot.ParamsDefinition;
    rid: 'ri.action.calibrate-dispensing-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-dispensing-robot';

    signatures: calibrateDispensingRobot.Signatures;
  };
  apiName: 'calibrateDispensingRobot';
  type: 'action';
  unsanitizedApiName: 'calibrate-dispensing-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateDispensingRobot: calibrateDispensingRobot = {
  apiName: 'calibrateDispensingRobot',
  type: 'action',
  unsanitizedApiName: 'calibrate-dispensing-robot',
  osdkMetadata: $osdkMetadata,
};
