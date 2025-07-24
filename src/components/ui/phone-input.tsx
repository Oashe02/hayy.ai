import * as React from "react";
import { CheckIcon, ChevronsUpDown } from "lucide-react";
import * as RPNInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";

import { Button } from "@/components/ui/button";
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type PhoneInputProps = Omit<
	React.ComponentProps<"input">,
	"onChange" | "value" | "ref"
> &
	Omit<RPNInput.Props<typeof RPNInput.default>, "onChange"> & {
		onChange?: (value: RPNInput.Value) => void;
	};

const PhoneInput: React.ForwardRefExoticComponent<PhoneInputProps> =
	React.forwardRef<React.ElementRef<typeof RPNInput.default>, PhoneInputProps>(
		({ className, onChange, ...props }, ref) => {
			return (
				<RPNInput.default
					ref={ref}
					className={cn("flex", className)}
					flagComponent={FlagComponent}
					countrySelectComponent={CountrySelect}
					inputComponent={InputComponent}
					smartCaret={false}
					/**
					 * Handles the onChange event.
					 *
					 * react-phone-number-input might trigger the onChange event as undefined
					 * when a valid phone number is not entered. To prevent this,
					 * the value is coerced to an empty string.
					 *
					 * @param {E164Number | undefined} value - The entered value
					 */
					onChange={(value) => onChange?.(value || ("" as RPNInput.Value))}
					{...props}
				/>
			);
		},
	);
PhoneInput.displayName = "PhoneInput";

const InputComponent = React.forwardRef<
	HTMLInputElement,
	React.ComponentProps<"input">
>(({ className, ...props }, ref) => (
	<Input
		className={cn(
			"rounded-e-lgrounded-r-[2px] rounded-s-none bg-[#19233c]",
			className,
		)}
		{...props}
		ref={ref}
		dir="ltr"
	/>
));
InputComponent.displayName = "InputComponent";

type CountryEntry = { label: string; value: RPNInput.Country | undefined };

type CountrySelectProps = {
	disabled?: boolean;
	value: RPNInput.Country;
	options: CountryEntry[];
	onChange: (country: RPNInput.Country) => void;
};

// List of common countries to show at the top
const COMMON_COUNTRIES: RPNInput.Country[] = [
  'US', 'GB', 'AE', 'SA', 'IN', 'CA', 'AU', 'FR', 'DE', 'JP',
  'CN', 'SG', 'PK', 'EG', 'QA', 'KW', 'BH', 'OM', 'JO', 'TR'
];

// Group countries by region
const groupCountries = (countries: CountryEntry[]) => {
  const common: CountryEntry[] = [];
  const middleEast: CountryEntry[] = [];
  const asia: CountryEntry[] = [];
  const europe: CountryEntry[] = [];
  const americas: CountryEntry[] = [];
  const africa: CountryEntry[] = [];
  const others: CountryEntry[] = [];

  const middleEastCodes = ['AE', 'SA', 'QA', 'KW', 'BH', 'OM', 'JO', 'LB', 'IQ', 'YE', 'SY', 'PS', 'IL'];
  const asiaCodes = ['IN', 'CN', 'JP', 'SG', 'PK', 'BD', 'ID', 'MY', 'TH', 'VN', 'PH', 'KR'];
  const europeCodes = ['GB', 'FR', 'DE', 'IT', 'ES', 'NL', 'CH', 'SE', 'NO', 'FI', 'DK', 'BE', 'AT', 'PT', 'GR', 'IE', 'PL', 'RU'];
  const americasCodes = ['US', 'CA', 'MX', 'BR', 'AR', 'CO', 'PE', 'CL', 'VE'];
  const africaCodes = ['EG', 'ZA', 'NG', 'KE', 'MA', 'DZ', 'TZ', 'ET', 'GH', 'ZW'];

  countries.forEach(country => {
    if (!country.value) return;
    
    if (COMMON_COUNTRIES.includes(country.value)) {
      common.push(country);
    } else if (middleEastCodes.includes(country.value)) {
      middleEast.push(country);
    } else if (asiaCodes.includes(country.value)) {
      asia.push(country);
    } else if (europeCodes.includes(country.value)) {
      europe.push(country);
    } else if (americasCodes.includes(country.value)) {
      americas.push(country);
    } else if (africaCodes.includes(country.value)) {
      africa.push(country);
    } else {
      others.push(country);
    }
  });

  return { common, middleEast, asia, europe, americas, africa, others };
};

const CountrySelect = ({
  disabled,
  value: selectedCountry,
  options: countryList,
  onChange,
}: CountrySelectProps) => {
  const [searchQuery, setSearchQuery] = React.useState('');
  
  const { common, middleEast, asia, europe, americas, africa, others } = 
    React.useMemo(() => groupCountries(countryList), [countryList]);

  const filteredCountries = React.useMemo(() => {
    if (!searchQuery) return null;
    
    const query = searchQuery.toLowerCase();
    return countryList.filter(
      ({ label, value }) => 
        value && 
        (label.toLowerCase().includes(query) || 
         (value as string).toLowerCase().includes(query))
    );
  }, [countryList, searchQuery]);

  const renderCountryGroup = (countries: CountryEntry[], groupName?: string) => (
    <>
      {groupName && (
        <div className="px-2 py-1.5 text-xs font-medium text-gray-400">
          {groupName}
        </div>
      )}
      {countries.map(({ value, label }) =>
        value ? (
          <CountrySelectOption
            key={value}
            country={value}
            countryName={label}
            selectedCountry={selectedCountry}
            onChange={onChange}
          />
        ) : null
      )}
    </>
  );

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="group flex gap-1 hover:bg-[#111827] hover:text-white rounded-sm rounded-l-[2px] rounded-r-none border-r-0 bg-[#19233c] px-3 focus:z-10"
          disabled={disabled}
          dir="ltr"
        >
          <FlagComponent
            country={selectedCountry}
            countryName={selectedCountry}
          />
          <ChevronsUpDown
            className={cn(
              "-mr-2 size-4 text-white group-hover:text-white group-focus:text-white group-active:text-white",
              disabled ? "hidden" : "opacity-100"
            )}
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] bg-[#19233c] text-white p-0" dir="ltr">
        <Command className="bg-[#19233c]">
          <CommandInput
            placeholder="Search country..."
            className="text-white [&_svg]:!text-white [&_svg]:!fill-white [&_svg]:!opacity-100"
            value={searchQuery}
            onValueChange={setSearchQuery}
          />
          <CommandList>
            <ScrollArea className="h-72 text-white">
              <CommandEmpty>No country found.</CommandEmpty>
              <CommandGroup>
                {filteredCountries ? (
                  filteredCountries.map(({ value, label }) =>
                    value ? (
                      <CountrySelectOption
                        key={value}
                        country={value}
                        countryName={label}
                        selectedCountry={selectedCountry}
                        onChange={onChange}
                      />
                    ) : null
                  )
                ) : (
                  <>
                    {renderCountryGroup(common, 'Frequently Used')}
                    {renderCountryGroup(middleEast, 'Middle East')}
                    {renderCountryGroup(asia, 'Asia')}
                    {renderCountryGroup(europe, 'Europe')}
                    {renderCountryGroup(americas, 'Americas')}
                    {renderCountryGroup(africa, 'Africa')}
                    {others.length > 0 && renderCountryGroup(others, 'Other Countries')}
                  </>
                )}
              </CommandGroup>
            </ScrollArea>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

interface CountrySelectOptionProps extends RPNInput.FlagProps {
	selectedCountry: RPNInput.Country;
	onChange: (country: RPNInput.Country) => void;
}

const CountrySelectOption = ({
	country,
	countryName,
	selectedCountry,
	onChange,
}: CountrySelectOptionProps) => {
	return (
		<CommandItem
			className="gap-2 group hover:bg-[#111827] hover:text-white data-[selected=true]:bg-[#111827] data-[selected=true]:text-white"
			onSelect={() => onChange(country)}
		>
			<FlagComponent country={country} countryName={countryName} />
			<span className="flex-1 text-sm text-white group-hover:text-white">{countryName}</span>
			<span className="text-sm text-white group-hover:text-white">{`+${RPNInput.getCountryCallingCode(country)}`}</span>
			<CheckIcon
				className={`ml-auto size-4 ${country === selectedCountry ? "opacity-100" : "opacity-0"} group-hover:text-white`}
			/>
		</CommandItem>
	);
};

const FlagComponent = ({ country, countryName }: RPNInput.FlagProps) => {
	const Flag = flags[country];

	return (
		<span className="flex h-4 w-6 overflow-hidden rounded-sm bg-foreground/20 [&_svg]:size-full">
			{Flag && <Flag title={countryName} />}
		</span>
	);
};

export { PhoneInput };
