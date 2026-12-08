#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("efic.in");
bool compus[1000002];

int main()
{
    int n;
    fin >> n;                           // 2 <= n <= 1000000
    long long marcari = 0;
    for (long long i = 2; i * i <= n; i++)
        if (!compus[i])
            for (long long j = i * i; j <= n; j += i)   // multiplii lui i incep de la i*i
            {
                compus[j] = true;
                marcari++;
            }
    int nr = 0;
    for (int i = 2; i <= n; i++)
        if (!compus[i]) nr++;
    cout << "numere prime: " << nr << "\n";
    cout << "marcari: " << marcari << "\n";
    return 0;
}
