import { Locale } from 'date-fns';

export interface I18nInterface {
  example: string;
  locale: Locale;
  dateFormat:
    | 'MM/dd/yyyy'
    | 'dd/MM/yyyy'
    | 'yyyy/MM/dd'
    | 'yyyy/dd/MM'
    | 'MMMM d, yyyy';
  timeFormat: '12' | '24';
  months: {
    long: {
      january: string;
      february: string;
      march: string;
      april: string;
      may: string;
      june: string;
      july: string;
      august: string;
      september: string;
      october: string;
      november: string;
      december: string;
    };
    short: {
      january: string;
      february: string;
      march: string;
      april: string;
      may: string;
      june: string;
      july: string;
      august: string;
      september: string;
      october: string;
      november: string;
      december: string;
    };
  };
  days: {
    long: {
      monday: string;
      tuesday: string;
      wednesday: string;
      thursday: string;
      friday: string;
      saturday: string;
      sunday: string;
    };
    short: {
      monday: string;
      tuesday: string;
      wednesday: string;
      thursday: string;
      friday: string;
      saturday: string;
      sunday: string;
    };
    min: {
      monday: string;
      tuesday: string;
      wednesday: string;
      thursday: string;
      friday: string;
      saturday: string;
      sunday: string;
    };
  };
  emptyItemsListText: string;
  alert: {
    dismissAriaLabel: string;
  };
  breadcrumb: {
    navAriaLabel: string;
  };
  characterCounter: {
    characterAllowed: string;
    charactersAllowed: string;
    characterLeft: string;
    charactersLeft: string;
    characterOver: string;
    charactersOver: string;
  };
  charts: {
    line: {
      chartTabLabel: string;
      dataLegendsLabel: string;
      dataTabLabel: string;
      keyboardInstructions: string;
      keyboardInstructionsHeader: string;
      keyboardInstructionsTooltip: string;
      legendButtonAriaLabel: string;
    };
    toolbar?: {
      defaultTitle?: string;
      downloadAsCsv?: string;
      downloadAsJpg?: string;
      downloadAsPng?: string;
      exitFullScreen?: string;
      legendInstructions?: string;
      makeFullScreen?: string;
      moreOptionsAriaLabel?: string;
      showAsTableTooltip?: string;
      tabularRepresentationLabel?: string;
    };
  };
  combobox: {
    clearIndicatorAriaLabel: string;
    createLabel: string;
    clearAnnounce: string;
    /** Legacy fallback selection message. Supports {selectedItem}. */
    itemSelectedAnnounce?: string;
    /** Legacy fallback message when no results are available. */
    noResultsAnnounce?: string;
    /** Legacy fallback for one result. Supports {resultCount}. */
    singleResultAnnounce?: string;
    /** Legacy fallback for multiple results. Supports {resultCount}. */
    multipleResultsAnnounce?: string;
    multi: {
      clearIndicatorAriaLabel: string;
      clearAnnounce: string;
      removeItemAnnounce: string;
      ariaLabelWithSelectedItems: string;
      ariaLabelWithoutSelectedItems: string;
    };
    loading: string;
  };
  datePicker: {
    startOfWeek:
      | 'sunday'
      | 'monday'
      | 'tuesday'
      | 'wednesday'
      | 'thursday'
      | 'friday'
      | 'saturday';
    calendarIconAriaLabel: string;
    calendarOpenAnnounce: string;
    calendarCloseAriaLabel: string;
    previousMonthAriaLabel: string;
    nextMonthAriaLabel: string;
    disabledDayAriaLabel: string;
    selectedDayAriaLabel: string;
    todayAriaLabel: string;
    today: string;
    navigateToCurrentDateAriaLabel: string;
    backToCalendarAriaLabel: string;
    backToCalendar: string;
    selectMonth: string;
    selectYear: string;
    day: string;
    month: string;
    year: string;
    invalidYearError: string;

    helpModal: {
      header: string;
      helpButtonAriaLabel: string;
      tooltipContent: string;
      enter: {
        ariaLabel: string;
        explanation: string;
      };
      rightAndLeftArrowKeys: {
        ariaLabel: string;
        explanation: string;
      };
      upAndDownArrowKeys: {
        ariaLabel: string;
        explanation: string;
      };
      pageUpAndPageDownKeys: {
        ariaLabel: string;
        displayValue: string;
        explanation: string;
      };
      homeAndEndKeys: {
        ariaLabel: string;
        displayValue: string;
        explanation: string;
      };
      escape: {
        ariaLabel: string;
        displayValue: string;
        explanation: string;
      };
    };
  };
  dateTimePickerLabel: string;
  dropdown: {
    toggleMenuAriaLabel: string;
  };
  dropzone: {
    browseFiles: string;
    dragMessage: string;
    errors: {
      [key: string]: {
        header?: string;
        message: string;
      };
    };
    files: string;
    bytes: string;
    deleteFile: string;
    removeFile: string;
    fileAdded: string;
    filesAdded: string;
    fileRemoved: string;
    fileDeleted: string;
    fileUploading: string;
    fileUploaded: string;
  };
  header: {
    navigationButtonLabel: string;
    search: {
      input: {
        ariaLabel: string;
        placeholder: string;
      };
      iconAriaLabel: string;
    };
  };
  indeterminateCheckbox: {
    isCheckedAnnounce: string;
    isIndeterminateAnnounce: string;
    isUncheckedAnnounce: string;
  };
  input: {
    isClearableAriaLabel: string;
  };
  loadingIndicator: {
    progressBar: {
      messages: {
        first: string;
        second: string;
        third: string;
      };
    };
    spinner: {
      messages: {
        first: string;
        second: string;
        third: string;
      };
    };
  };
  modal: {
    closeAriaLabel: string;
  };
  multiCombobox: {
    selectedItemButtonAriaLabel: string;
  };
  multiSelect: {
    placeholder: string;
    selectedItemButtonAriaLabel: string;
  };
  pagination: {
    nextButtonLabel: string;
    nextTooltipLabel?: string;
    pageJumpLabel?: string;
    previousButtonLabel: string;
    previousTooltipLabel?: string;
    pageButtonLabel: string;
  };
  password: {
    shown: {
      ariaLabel: string;
      buttonText: string;
      announce: string;
    };
    hidden: {
      ariaLabel: string;
      buttonText: string;
      announce: string;
    };
  };
  search: {
    input: {
      ariaLabel: string;
      placeholder: string;
    };
    iconAriaLabel: string;
  };
  select: {
    placeholder: string;
    clearIndicatorAriaLabel: string;
    clearAnnounce: string;
    expandedAnnounce: string;
    collapsedAnnounce: string;
    /** Legacy fallback selection message. Supports {selectedItem}. */
    itemSelectedAnnounce?: string;
    /** Legacy fallback message when no results are available. */
    noResultsAnnounce?: string;
    /** Legacy fallback for one result. Supports {resultCount}. */
    singleResultAnnounce?: string;
    /** Legacy fallback for multiple results. Supports {resultCount}. */
    multipleResultsAnnounce?: string;
    multi: {
      clearIndicatorAriaLabel: string;
      clearAnnounce: string;
      removeItemAnnounce: string;
      ariaLabelWithSelectedItems: string;
      ariaLabelWithoutSelectedItems: string;
    };
  };
  simplePagination: {
    ofLabel: string;
    pageNumberLabel: string;
    pageLabel: string;
    pagesLabel: string;
    selectedLabel: string;
    selectPageLabel: string;
  };
  skipLink: {
    buttonText: string;
  };
  spinner: {
    ariaLabel: string;
  };
  stepper: {
    completionLabel: string;
    stepLabel: string;
    stepOfLabel: string;
  };
  table: {
    pagination: {
      ofLabel: string;
      nextAriaLabel: string;
      previousAriaLabel: string;
      rowsPerPageLabel: string;
    };
    selectable: {
      sortButtonAriaLabel: string;
      sortButtonAriaLabelBySelected: string;
      sortDirectionNone: string;
      selectAllRowsAriaLabel: string;
      selectRowAriaLabel: string;
      deselectAllRowsAriaLabel: string;
      deselectRowAriaLabel: string;
    };
  };
  tabs: {
    horizontalTabsInstructions: string;
    verticalTabsInstructions: string;
    previousButtonLabel: string;
    nextButtonLabel: string;
    scrolledBackAnnounce: string;
    scrolledForwardAnnounce: string;
  };
  tag: {
    deleteAriaLabel: string;
  };
  timePicker: {
    hoursAriaLabel: string;
    minutesAriaLabel: string;
    amButtonAriaLabel: string;
    pmButtonAriaLabel: string;
    amSelectedAnnounce: string;
    pmSelectedAnnounce: string;
  };
  wizard: {
    navigationLabel: string;
    optional: string;
    actions: {
      previous: string;
      next: string;
      submit: string;
      cancel: string;
    };
  };
  alertVariants: {
    info: string;
    success: string;
    warning: string;
    danger: string;
  };
  /**
   * @deprecated Superseded by `treeView.itemExpandedAnnounce` /
   * `treeView.itemCollapsedAnnounce`. A value set here is still used, as long
   * as its replacement has been left at its default.
   */
  expansionState: {
    expanded: string;
    collapsed: string;
  };
  treeView?: {
    itemExpandedAnnounce?: string;
    itemCollapsedAnnounce?: string;
    allItemsExpandedAnnounce?: string;
    allItemsCollapsedAnnounce?: string;
    itemSelectedAnnounce?: string;
    itemDeselectedAnnounce?: string;
    itemPartiallySelectedAnnounce?: string;
    branchSelectedAnnounce?: string;
    branchDeselectedAnnounce?: string;
  };
}
