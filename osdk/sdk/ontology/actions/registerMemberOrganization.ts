import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMemberOrganization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualRevenueMclp: {
      displayName: 'AnnualRevenueMclp';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    joinedDate: {
      displayName: 'JoinedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rutNumber: {
      displayName: 'RutNumber';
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
   * Registers a new member organization in SOFOFA and links it to its regulatory sector.
   */
  export interface Params {
    readonly annualRevenueMclp?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly joinedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly memberId: ActionParam.PrimitiveType<'string'>;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly rutNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new member organization in SOFOFA and links it to its regulatory sector.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMemberOrganization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMemberOrganization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new member organization in SOFOFA and links it to its regulatory sector.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualRevenueMclp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinedDate]
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} memberId
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"string">} rutNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMemberOrganization extends ActionDefinition<registerMemberOrganization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMemberOrganization';
    description: 'Registers a new member organization in SOFOFA and links it to its regulatory sector.';
    displayName: 'Register Member Organization';
    modifiedEntities: {
      MemberOrganization: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMemberOrganization.ParamsDefinition;
    rid: 'ri.action.register-member-organization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-member-organization';

    signatures: registerMemberOrganization.Signatures;
  };
  apiName: 'registerMemberOrganization';
  type: 'action';
  unsanitizedApiName: 'register-member-organization';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMemberOrganization: registerMemberOrganization = {
  apiName: 'registerMemberOrganization',
  type: 'action',
  unsanitizedApiName: 'register-member-organization',
  osdkMetadata: $osdkMetadata,
};
